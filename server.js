require("dotenv").config();

console.log(
  "OpenWeather API Key Loaded:",
  process.env.OPENWEATHER_API_KEY ? "YES" : "NO"
);

const generatePDF = require("./pdf/pdfReport");
const generateDailyPDF = require("./daily/dailyPdfReport");

const {
    generateCropHealthReport,
    generateDailyFarmInsights,
    generateLeafReport,
    generateFarmChatResponse,
    generateDashboardExplanation,
    generateChartExplanation
} = require("./ollama");
const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const http = require("http");
const { Server } = require("socket.io");
const { spawn } = require("child_process");
const path = require("path");
const multer = require("multer");
const fs = require("fs");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

console.log("✅ Loaded NEW ollama.js");

const PORT = 3000;
const diseaseInfo = JSON.parse(
    fs.readFileSync(
        path.join(__dirname, "leaf_disease", "disease_info.json"),
        "utf8"
    )
);

let activeCity = "Mumbai";

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));


// ==========================================
// Latest Live Sensor Data
// ==========================================

let latestSensorData = {

    temperature: "--",
    humidity: "--",
    moisture: "--",

    prediction: "--",

    diseasePrediction: "--",
    diseaseConfidence: "--",

    rainProbability: "--",
    expectedRainfall: "--",

    recommendation: "No recommendation"

};

// ==========================================
// AI Report Cache
// ==========================================

let latestAIReport = "AI report is being generated...";

let lastAIUpdate = null;

const AI_REPORT_INTERVAL_MS = 60 * 1000;
let lastAIReportAt = 0;
let aiReportInProgress = false;

let latestDailyInsights = null;

// Global Health Values
let healthScore = 100;

let healthStatus = "EXCELLENT";

// ==========================================
// Leaf Image Upload Configuration
// ==========================================

const storage = multer.diskStorage({

    destination: function(req, file, cb){

        cb(
            null,
            path.join(
                __dirname,
                "leaf_disease",
                "uploads"
            )
        );

    },

    filename: function(req, file, cb){

        cb(
            null,
            Date.now() +
            path.extname(file.originalname)
        );

    }

});

const upload = multer({ storage });


// DATABASE
const db = new sqlite3.Database("./soiliq.db");

db.run(`
CREATE TABLE IF NOT EXISTS sensor_data (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp TEXT,
    moisture REAL,
    soil_raw REAL,
    temperature REAL,
    humidity REAL,
    prediction TEXT
)
`);

db.run(`ALTER TABLE sensor_data ADD COLUMN disease_prediction TEXT`, () => {});
db.run(`ALTER TABLE sensor_data ADD COLUMN disease_confidence REAL`, () => {});
db.run(`ALTER TABLE sensor_data ADD COLUMN disease_recommendation TEXT`, () => {});

// WEATHER FORECAST HELPER
async function getWeatherForecast(city = "Mumbai")
{
  try
  {
    const apiKey =
      process.env.OPENWEATHER_API_KEY;

    const forecastURL =
      `https://api.openweathermap.org/data/2.5/forecast` +
      `?q=${encodeURIComponent(city)}` +
      `&appid=${apiKey}` +
      `&units=metric`;

    const response =
      await fetch(forecastURL);

    const forecastData =
      await response.json();

    if (!response.ok)
    {
      console.error(
        "Forecast helper error:",
        forecastData
      );

      return null;
    }

    const nextForecasts =
      forecastData.list.slice(0, 4);

    const maximumRainProbability =
      Math.max(
        ...nextForecasts.map(
          item =>
            Math.round((item.pop || 0) * 100)
        )
      );

    const totalExpectedRainfall =
      nextForecasts.reduce(
        (total, item) =>
          total +
          (
            item.rain &&
            item.rain["3h"] !== undefined
              ? item.rain["3h"]
              : 0
          ),
        0
      );

    return {
      city: forecastData.city.name,

      maximum_rain_probability:
        maximumRainProbability,

      total_expected_rainfall:
        Number(
          totalExpectedRainfall.toFixed(2)
        ),

      rain_expected:
        maximumRainProbability >= 50
    };
  }
  catch (error)
  {
    console.error(
      "Forecast helper exception:",
      error.message
    );

    return null;
  }
}

// RECOMMENDATION LOGIC
function getRecommendations(data)
{
  const recommendations = [];

  if (Number(data.moisture) < 40)
  {
    recommendations.push({
      type: "warning",
      message: "Irrigate now — moisture below 40%"
    });
  }

  if (Number(data.temperature) > 35)
  {
    recommendations.push({
      type: "danger",
      message: "High temperature detected"
    });
  }

  if (Number(data.humidity) > 80)
  {
    recommendations.push({
      type: "info",
      message: "High humidity detected"
    });
  }

  if (recommendations.length === 0)
  {
    recommendations.push({
      type: "ok",
      message: "Soil conditions are stable"
    });
  }

  return recommendations;
}

// ============================================
// CROP-SPECIFIC IRRIGATION RULES
// ============================================

const cropRules = {

  mango: {
    dry: 35,
    optimal: 60,
    veryWet: 85
  },

  orange: {
    dry: 40,
    optimal: 65,
    veryWet: 85
  },

  rice: {
    dry: 60,
    optimal: 90,
    veryWet: 100
  },

  cotton: {
    dry: 30,
    optimal: 55,
    veryWet: 80
  },

  wheat: {
    dry: 35,
    optimal: 60,
    veryWet: 80
  },

  sugarcane: {
    dry: 55,
    optimal: 85,
    veryWet: 100
  }

};

async function getSmartRecommendations(
  data,
  city = "Mumbai"
)
{
  const recommendations = [];

  const forecast =
    await getWeatherForecast(city);

    console.log("========== FORECAST ==========");
console.log(forecast);
console.log("==============================");

  const moisture =
    Number(data.moisture);

  const temperature =
    Number(data.temperature);

  const humidity =
    Number(data.humidity);

  const crop =
  String(data.prediction || "").toLowerCase();

const rule =
  cropRules[crop] || {
    dry: 40,
    optimal: 60,
    veryWet: 85
  };

// ======================================
// SOIL MOISTURE STATUS
// ======================================

// ======================================
// SOIL MOISTURE STATUS
// ======================================

let moistureStatus = "";

if (moisture < rule.dry - 10)
{
    moistureStatus = "critical";
}
else if (moisture < rule.dry)
{
    moistureStatus = "slightlyDry";
}
else if (moisture <= rule.optimal)
{
    moistureStatus = "optimal";
}
else if (moisture <= rule.optimal + 10)
{
    moistureStatus = "wet";
}
else
{
    moistureStatus = "waterlogged";
}


  function predictionEmoji(crop)
{
    switch (crop)
    {
        case "mango":
            return "🥭";

        case "orange":
            return "🍊";

        case "rice":
            return "🌾";

        case "cotton":
            return "🌱";

        case "wheat":
            return "🌾";

        case "sugarcane":
            return "🎋";

        default:
            return "🌿";
    }
}

  // ======================================
// SMART IRRIGATION DECISION
// ======================================

switch (moistureStatus)
{
  case "critical":

    // Heavy Rain Expected
    if (
        forecast &&
        forecast.maximum_rain_probability >= 70 &&
        forecast.total_expected_rainfall >= 5
    )
    {
        recommendations.push({

            type: "info",

            message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Rain Probability : ${forecast.maximum_rain_probability}%

Expected Rainfall : ${forecast.total_expected_rainfall} mm

Decision

🌧 Heavy rainfall expected.

🚫 Delay irrigation.

🌱 Recheck soil moisture after rainfall.`

        });

        break;
    }

    // Light Rain Expected
    if (
        forecast &&
        forecast.maximum_rain_probability >= 70 &&
        forecast.total_expected_rainfall < 5
    )
    {
        recommendations.push({

            type: "warning",

            message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Rain Probability : ${forecast.maximum_rain_probability}%

Expected Rainfall : ${forecast.total_expected_rainfall} mm

Decision

🌦 Light rainfall expected.

💧 Immediate irrigation is still recommended.

Rainfall is insufficient to restore optimal soil moisture.`

        });

        break;
    }

    // Normal Dry Condition
    recommendations.push({

        type: "danger",

        message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Rain Probability : ${
forecast
? forecast.maximum_rain_probability
: 0
}%

Expected Rainfall : ${
forecast
? forecast.total_expected_rainfall
: 0
} mm

Decision

💧 Immediate irrigation required.`

    });

    break;


  case "slightlyDry":

    // ==========================================
    // HEAVY RAIN EXPECTED
    // ==========================================

    if (
        forecast &&
        forecast.maximum_rain_probability >= 70 &&
        forecast.total_expected_rainfall >= 5
    )
    {
        recommendations.push({

            type: "info",

            message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Rain Probability : ${forecast.maximum_rain_probability}%

Expected Rainfall : ${forecast.total_expected_rainfall} mm

Decision

🌧 Heavy rainfall expected.

🚫 Delay irrigation.

🌱 Monitor soil after rainfall.`

        });

        break;
    }

    // ==========================================
    // LIGHT RAIN EXPECTED
    // ==========================================

    if (
        forecast &&
        forecast.maximum_rain_probability >= 70 &&
        forecast.total_expected_rainfall < 5
    )
    {
        recommendations.push({

            type: "warning",

            message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Rain Probability : ${forecast.maximum_rain_probability}%

Expected Rainfall : ${forecast.total_expected_rainfall} mm

Decision

🌦 Light rainfall expected.

💧 Light irrigation is recommended.

Rainfall alone may not be sufficient.`

        });

        break;
    }

    // ==========================================
    // NORMAL SLIGHTLY DRY
    // ==========================================

    recommendations.push({

        type: "warning",

        message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Decision

💧 Light irrigation recommended.`

    });

    break;

    case "optimal":

    // ==========================================
    // OPTIMAL + HEAVY RAIN
    // ==========================================

    if (
        forecast &&
        forecast.maximum_rain_probability >= 70 &&
        forecast.total_expected_rainfall >= 5
    )
    {
        recommendations.push({

            type: "info",

            message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Rain Probability : ${forecast.maximum_rain_probability}%

Expected Rainfall : ${forecast.total_expected_rainfall} mm

Decision

🌧 Heavy rainfall expected.

🚫 No irrigation required.

🌱 Monitor soil moisture after rainfall.`

        });

        break;
    }

    // ==========================================
    // OPTIMAL + LIGHT RAIN
    // ==========================================

    if (
        forecast &&
        forecast.maximum_rain_probability >= 70 &&
        forecast.total_expected_rainfall < 5
    )
    {
        recommendations.push({

            type: "ok",

            message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Rain Probability : ${forecast.maximum_rain_probability}%

Expected Rainfall : ${forecast.total_expected_rainfall} mm

Decision

🌦 Light rainfall expected.

✅ No irrigation required.

🌱 Soil moisture is already within the ideal range.`

        });

        break;
    }

    // ==========================================
    // NORMAL OPTIMAL
    // ==========================================

    recommendations.push({

        type: "ok",

        message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Status : Optimal

Decision

✅ No irrigation required.`

    });

    break;

case "wet":

    // ==========================================
    // WET + HEAVY RAIN
    // ==========================================

    if (
        forecast &&
        forecast.maximum_rain_probability >= 70 &&
        forecast.total_expected_rainfall >= 5
    )
    {
        recommendations.push({

            type: "warning",

            message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Rain Probability : ${forecast.maximum_rain_probability}%

Expected Rainfall : ${forecast.total_expected_rainfall} mm

Decision

⚠ High soil moisture detected.

🌧 Heavy rainfall expected.

🚫 Do NOT irrigate.

💦 Ensure proper drainage.

🌱 Monitor field after rainfall.`

        });

        break;
    }

    // ==========================================
    // WET + LIGHT RAIN
    // ==========================================

    if (
        forecast &&
        forecast.maximum_rain_probability >= 70 &&
        forecast.total_expected_rainfall < 5
    )
    {
        recommendations.push({

    type: "warning",

    message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Rain Probability : ${forecast.maximum_rain_probability}%

Expected Rainfall : ${forecast.total_expected_rainfall} mm

Decision

⚠ Soil moisture is above the ideal range.

🌦 Light rainfall expected.

🚫 Do NOT irrigate.

💦 Monitor drainage and allow excess water to drain.`
});

        break;
    }

    // ==========================================
    // NORMAL WET
    // ==========================================

    recommendations.push({

    type: "warning",

    message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Status : Above Ideal

Decision

⚠ Soil moisture is higher than the recommended range.

🚫 Do NOT irrigate.

🌱 Continue monitoring until moisture returns to the ideal range.`
});

    break;

case "waterlogged":

    // ==========================================
    // WATERLOGGED + HEAVY RAIN
    // ==========================================

    if (
        forecast &&
        forecast.maximum_rain_probability >= 70 &&
        forecast.total_expected_rainfall >= 5
    )
    {
        recommendations.push({

            type: "danger",

            message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Rain Probability : ${forecast.maximum_rain_probability}%

Expected Rainfall : ${forecast.total_expected_rainfall} mm

Decision

🚨 Waterlogging risk is HIGH.

🌧 Heavy rainfall expected.

🚫 Stop irrigation immediately.

💦 Ensure proper drainage.

🌱 Inspect the field after rainfall.`

        });

        break;
    }

    // ==========================================
    // WATERLOGGED + LIGHT RAIN
    // ==========================================

    if (
        forecast &&
        forecast.maximum_rain_probability >= 70 &&
        forecast.total_expected_rainfall < 5
    )
    {
        recommendations.push({

            type: "danger",

            message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Rain Probability : ${forecast.maximum_rain_probability}%

Expected Rainfall : ${forecast.total_expected_rainfall} mm

Decision

🚫 Stop irrigation immediately.

🌦 Light rainfall expected.

💦 Monitor drainage and allow excess water to drain.`

        });

        break;
    }

    // ==========================================
    // NORMAL WATERLOGGED
    // ==========================================

    recommendations.push({

        type: "danger",

        message:

`🧠 DECISION REPORT

Crop : ${predictionEmoji(crop)} ${crop.toUpperCase()}

Current Moisture : ${moisture}%

Ideal Range : ${rule.dry}% - ${rule.optimal}%

Status : Waterlogged

Decision

🚫 Stop irrigation immediately.

💦 Improve field drainage.

🌱 Wait until soil moisture returns to the ideal range.`

    });

    break;

}

  if (temperature > 35)
  {
    recommendations.push({
      type: "danger",
      message:
        "High temperature detected"
    });
  }


  if (humidity > 80)
  {
    recommendations.push({
      type: "info",
      message:
        "High humidity detected"
    });
  }


  if (recommendations.length === 0)
  {
    recommendations.push({
      type: "ok",
      message:
        "Soil and weather conditions are stable"
    });
  }

  console.log("========== RECOMMENDATIONS ==========");
console.log(recommendations);
console.log("====================================");

  return {
    recommendations,
    forecast,
    moistureStatus
};
}

// PYTHON KNN PREDICTION
function runPrediction(sensorData)
{
  return new Promise((resolve) =>
  {
    const python = spawn(
      "python",
      [path.join(__dirname, "predict.py")]
    );

    let output = "";
    let errorOutput = "";

    python.stdout.on("data", (data) =>
    {
      output += data.toString();
    });

    python.stderr.on("data", (data) =>
    {
      errorOutput += data.toString();
    });

    python.on("error", (error) =>
    {
      console.error("Python start error:", error.message);
      resolve("Prediction unavailable");
    });

    python.on("close", () =>
    {
      if (errorOutput)
      {
        console.error("Python:", errorOutput);
      }

      try
      {
        const result = JSON.parse(output.trim());

        if (result.error)
        {
          console.error("Prediction error:", result.error);
          resolve("Prediction unavailable");
          return;
        }

        resolve(result.prediction);
      }
      catch (error)
      {
        console.error("Prediction parse error:", output);
        resolve("Prediction unavailable");
      }
    });

    python.stdin.write(JSON.stringify(sensorData));
    python.stdin.end();
  });
}


function runDiseasePrediction(sensorData, rainfall) {
  return new Promise((resolve) => {

    const python = spawn("python", [
      path.join(__dirname, "ai", "disease_predict.py"),
      sensorData.temperature,
      sensorData.humidity,
      sensorData.moisture,
      rainfall
    ]);

    let output = "";
    let errorOutput = "";

    python.stdout.on("data", (data) => {
      output += data.toString();
    });

    python.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    python.on("close", () => {
      if (errorOutput) {
        console.error(errorOutput);
      }

      try {
        resolve(JSON.parse(output));
      } catch (err) {
        console.error("Disease prediction parse error:", output);
        resolve(null);
      }
    });

  });
}

// DASHBOARD ROUTE
app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "index.html")
    );

});
app.get("/leaf", (req, res) => {

    res.sendFile(
        path.join(__dirname, "leaf.html")
    );

});


// SENSOR POST API
app.post("/api/sensor-data", (req, res) =>
{
  console.log("📥 POST /api/sensor-data", req.body);

  const {
    moisture,
    soil_raw,
    temperature,
    humidity
  } = req.body;

  // IMPORTANT:
  // Reply immediately to ESP32.
  // This prevents HTTP -11 read timeout.
  res.status(200).json({
    success: true,
    received: true
  });

  const sensorData = {
    moisture,
    soil_raw,
    temperature,
    humidity
  };

  const city = activeCity;

  runPrediction(sensorData)
  .then(async (prediction) =>
  {

    sensorData.prediction = prediction;

const smartResult =
  await getSmartRecommendations(
    sensorData,
    city
  );

const rainfall =
  smartResult.forecast
    ? smartResult.forecast.total_expected_rainfall
    : 0;

const diseaseResult =
  await runDiseasePrediction(
    sensorData,
    rainfall
  );

  

console.log("Disease Prediction:", diseaseResult);

    const recommendations =
      smartResult.recommendations;

    const forecast =
      smartResult.forecast;

    const moistureStatus =
    smartResult.moistureStatus;


    const timestamp = new Date().toLocaleString(
        "sv-SE",
        {
          timeZone: "Asia/Kolkata"
        }
      );

      db.run(
        `
        INSERT INTO sensor_data
(
  timestamp,
  moisture,
  soil_raw,
  temperature,
  humidity,
  prediction,
  
  disease_prediction,
  disease_confidence,
  disease_recommendation
)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
  timestamp,
  moisture,
  soil_raw ?? null,
  temperature,
  humidity,
  prediction,
  diseaseResult.prediction,
  diseaseResult.confidence,
  diseaseResult.recommendation
],
        async function(error)
        {
          if (error)
          {
            console.error(
              "Database error:",
              error.message
            );

            return;
          }

          const selectedRule =
    cropRules[prediction] || {
        dry: 40,
        optimal: 60,
        veryWet: 85
    };

    // ==========================================
// Store latest live data for AI Copilot
// ==========================================

latestSensorData = {

    temperature: sensorData.temperature,

    humidity: sensorData.humidity,

    moisture: sensorData.moisture,

    prediction: prediction,

    diseasePrediction: diseaseResult.prediction,

    diseaseConfidence: diseaseResult.confidence,

    diseaseRecommendation:
    diseaseResult.recommendation,

    rainProbability: forecast
        ? forecast.maximum_rain_probability
        : 0,

    expectedRainfall: forecast
        ? forecast.total_expected_rainfall
        : 0,

    recommendation:
        recommendations[0]?.message ||
        "No recommendation"

};

console.log("✅ Latest Sensor Data Updated");

await refreshAIReport();

const aiReport = latestAIReport;

console.log(latestSensorData);

          const newRow = {
    id: this.lastID,
    timestamp,

    moisture,
    soil_raw: soil_raw ?? null,
    temperature,
    humidity,

    prediction,

    diseasePrediction: diseaseResult.prediction,

diseaseConfidence: diseaseResult.confidence,

diseaseRecommendation: diseaseResult.recommendation,

aiReport: aiReport,

    recommendations,

    // NEW
    ideal_range: {
        min: selectedRule.dry,
        max: selectedRule.optimal
    },

    rain_probability:
        forecast
            ? forecast.maximum_rain_probability
            : 0,

    expected_rainfall:
        forecast
            ? forecast.total_expected_rainfall
            : 0
};

          console.log(
            "✅ Inserted row, prediction:",
            prediction
          );

          db.get(
  `SELECT
      prediction,
      disease_prediction,
      disease_confidence,
      disease_recommendation
   FROM sensor_data
   ORDER BY id DESC
   LIMIT 1`,
  [],
  (err, row) => {
    if (err) {
      console.error(err);
    } else {
      console.log("Latest DB Row:", row);
    }
  }
);

          console.log(
            "🚀 Emitting sensor-update:",
            newRow
          );

          io.emit("sensor-update", newRow);
        }
      );
    })
    .catch((error) =>
    {
      console.error(
        "Processing error:",
        error.message
      );
    });
});


// GET HISTORY
app.get("/api/sensor-data", (req, res) =>
{
  db.all(
    `
    SELECT *
    FROM sensor_data
    ORDER BY id DESC
    LIMIT 50
    `,
    (error, rows) =>
    {
      if (error)
      {
        return res.status(500).json({
          error: error.message
        });
      }

      rows.forEach((row) =>
      {
        row.recommendations =
          getRecommendations(row);
      });

      res.json(rows.reverse());
    }
  );
});


// GET LATEST
app.get("/api/sensor-data/latest", (req, res) =>
{
  db.get(
    `
    SELECT *
    FROM sensor_data
    ORDER BY id DESC
    LIMIT 1
    `,
    (error, row) =>
    {
      if (error)
      {
        return res.status(500).json({
          error: error.message
        });
      }

      if (!row)
      {
        return res.json({});
      }

      row.recommendations =
        getRecommendations(row);

      res.json(row);
    }
  );
});

// ==========================================
// DOWNLOAD PDF REPORT
// ==========================================

app.get("/api/download-report", (req, res) => {

    generatePDF(res, {

        city: activeCity,

        crop: latestSensorData.prediction || "--",
        cropConfidence: 100,

        disease: latestSensorData.diseasePrediction || "--",
        diseaseConfidence: latestSensorData.diseaseConfidence || "--",
        diseaseRecommendation:
            latestSensorData.diseaseRecommendation ||
            "No recommendation",

        temperature: latestSensorData.temperature || "--",
        humidity: latestSensorData.humidity || "--",
        moisture: latestSensorData.moisture || "--",
        rainfall: latestSensorData.expectedRainfall || "--",

        irrigation:
            latestSensorData.recommendation ||
            "No irrigation recommendation",

        aiReport:
            latestAIReport ||
            "AI report unavailable."

    });

});

app.get("/api/download-daily-report", (req, res) => {

    db.get(
        `
        SELECT

COUNT(*) AS totalReadings,

ROUND(AVG(temperature),1) AS avgTemperature,

ROUND(AVG(humidity),1) AS avgHumidity,

ROUND(AVG(moisture),1) AS avgMoisture,

ROUND(MAX(temperature),1) AS maxTemperature,

ROUND(MIN(temperature),1) AS minTemperature,

ROUND(MAX(humidity),1) AS maxHumidity,

ROUND(MIN(humidity),1) AS minHumidity,

ROUND(MAX(moisture),1) AS maxMoisture,

ROUND(MIN(moisture),1) AS minMoisture

FROM sensor_data

WHERE DATE(timestamp)=DATE('now','localtime')
        `,
        (err, row) => {

            if (err) {

                console.error(err);

                return res.status(500).json({

                    success:false,
                    error:err.message

                });

            }

            const dailyReport = {

    totalReadings: row.totalReadings,

    avgTemperature: row.avgTemperature,

    avgHumidity: row.avgHumidity,

    avgMoisture: row.avgMoisture,

    maxTemperature: row.maxTemperature,

    minTemperature: row.minTemperature,

    maxHumidity: row.maxHumidity,

    minHumidity: row.minHumidity,

    maxMoisture: row.maxMoisture,

    minMoisture: row.minMoisture

};

dailyReport.aiReport = latestAIReport;
dailyReport.aiInsights = latestDailyInsights;

generateDailyPDF(
    res,
    dailyReport
);

        }

    );

});

// SOCKET.IO
io.on("connection", (socket) =>
{
  console.log(
    "🔌 Client connected:",
    socket.id
  );

  socket.on("disconnect", () =>
  {
    console.log(
      "🔌 Client disconnected:",
      socket.id
    );
  });
});

// ======================================================
// ACTIVE REGION API
// ======================================================

app.post("/api/active-city", (req, res) =>
{
  const city =
    String(req.body.city || "").trim();

  if (!city)
  {
    return res.status(400).json({
      success: false,
      error: "City is required"
    });
  }

  activeCity = city;

  console.log(
    "📍 Active SoilIQ region:",
    activeCity
  );

  res.json({
    success: true,
    activeCity
  });
});

// ======================================================
// WEATHER API
// ======================================================

app.get("/api/weather", async (req, res) => {
  try {
    const city = req.query.city || "Mumbai";

    const apiKey = process.env.OPENWEATHER_API_KEY;

    const weatherURL =
      `https://api.openweathermap.org/data/2.5/weather` +
      `?q=${encodeURIComponent(city)}` +
      `&appid=${apiKey}` +
      `&units=metric`;

    const response = await fetch(weatherURL);

    const weatherData = await response.json();

    if (!response.ok) {
      console.log("❌ OpenWeather Error:", weatherData);

      return res.status(response.status).json({
        success: false,
        error: weatherData.message || "Weather API error"
      });
    }

    const weather = {
      city: weatherData.name,
      country: weatherData.sys.country,
      temperature: weatherData.main.temp,
      feels_like: weatherData.main.feels_like,
      humidity: weatherData.main.humidity,
      pressure: weatherData.main.pressure,
      weather: weatherData.weather[0].main,
      description: weatherData.weather[0].description,
      wind_speed: weatherData.wind.speed,
      clouds: weatherData.clouds.all,
      rainfall_1h:
  weatherData.rain &&
  weatherData.rain["1h"] !== undefined
    ? weatherData.rain["1h"]
    : null
    };

    console.log("🌦️ Weather Data:", weather);

    res.json({
      success: true,
      weather
    });
  } catch (error) {
    console.error("❌ Weather API Error:", error);

    res.status(500).json({
      success: false,
      error: "Unable to fetch weather data"
    });
  }
});

// ======================================================
// WEATHER FORECAST API
// ======================================================

app.get("/api/weather-forecast", async (req, res) => {
  try {
    const city = req.query.city || "Mumbai";

    const apiKey = process.env.OPENWEATHER_API_KEY;

    const forecastURL =
      `https://api.openweathermap.org/data/2.5/forecast` +
      `?q=${encodeURIComponent(city)}` +
      `&appid=${apiKey}` +
      `&units=metric`;

    const response = await fetch(forecastURL);

    const forecastData = await response.json();

    if (!response.ok) {
      console.log(
        "❌ OpenWeather Forecast Error:",
        forecastData
      );

      return res.status(response.status).json({
        success: false,
        error:
          forecastData.message ||
          "Weather forecast API error"
      });
    }

    const nextForecasts =
      forecastData.list
        .slice(0, 4)
        .map((item) => ({
          timestamp: item.dt_txt,
          temperature: item.main.temp,
          humidity: item.main.humidity,
          rain_probability:
            Math.round((item.pop || 0) * 100),
          rainfall_3h:
            item.rain &&
            item.rain["3h"] !== undefined
              ? item.rain["3h"]
              : null,
          weather: item.weather[0].main,
          description:
            item.weather[0].description
        }));

        const totalExpectedRainfall =
  nextForecasts.reduce(
    (total, item) =>
      total + (item.rainfall_3h || 0),
    0
  );

    const maximumRainProbability =
      Math.max(
        ...nextForecasts.map(
          item => item.rain_probability
        )
      );

    const rainExpected =
      maximumRainProbability >= 50;

    res.json({
      success: true,
      city: forecastData.city.name,
      forecast_hours: 12,
      maximum_rain_probability:
  maximumRainProbability,

total_expected_rainfall:
  Number(totalExpectedRainfall.toFixed(2)),

rain_expected: rainExpected,

forecasts: nextForecasts
    });
  }
  catch (error) {
    console.error(
      "❌ Forecast API Error:",
      error
    );

    res.status(500).json({
      success: false,
      error:
        "Unable to fetch weather forecast"
    });
  }
});

// ==========================================
// LEAF DISEASE PREDICTION API
// ==========================================

app.post(
  "/api/predict-leaf",
  upload.single("image"),
  async (req, res) => {

    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: "No image uploaded"
      });
    }

    const python = spawn("python", [
      path.join(
        __dirname,
        "leaf_disease",
        "predict_leaf.py"
      ),
      req.file.path
    ]);

    let output = "";
    let error = "";

    python.stdout.on("data", (data) => {
      output += data.toString();
    });

    python.stderr.on("data", (data) => {
      error += data.toString();
    });

    python.on("close", async () => {

      if (error) {
        console.log(error);
      }

      try {

        const result = JSON.parse(output);

// Get extra information from JSON
const info = diseaseInfo[result.prediction] || {};

// ==========================================
// Generate AI Report
// ==========================================

const aiReport =
await generateLeafReport({

    // Crop
    crop: info.crop || "Unknown",
    cropConfidence: result.confidence,

    // Sensor disease (not available here)
    sensorDisease:
    latestSensorData.diseasePrediction,

sensorConfidence:
    latestSensorData.diseaseConfidence,

    // Leaf disease
    leafDisease: info.disease || result.prediction,
    leafConfidence: result.confidence,
    leafSeverity: info.severity || "Unknown",
    treatment: info.treatment || [],

prevention: info.prevention || [],

    // Environment (optional here)
    // Live sensor values
temperature: latestSensorData.temperature,

humidity: latestSensorData.humidity,

moisture: latestSensorData.moisture,

rainfall: latestSensorData.expectedRainfall,

// Smart irrigation recommendation
// Smart irrigation recommendation
recommendation:
    "Use the latest irrigation recommendation from live sensor data.",

});

res.json({

    success: true,

    prediction: result.prediction,
    confidence: result.confidence,

    crop: info.crop || "Unknown",

    disease:
        info.disease || result.prediction,

    severity:
        info.severity || "Unknown",

    treatment:
        info.treatment || [],

    prevention:
        info.prevention || [],

    aiReport

});

      }
      catch(err){

        console.log(output);

        res.status(500).json({
          success:false,
          error:"Prediction failed"
        });

      }

    });

  }
);

// ==========================================
// Refresh AI Report
// ==========================================

async function refreshAIReport() {

  const now = Date.now();

  if (
    aiReportInProgress ||
    now - lastAIReportAt < AI_REPORT_INTERVAL_MS
  ) {
    return;
  }

  aiReportInProgress = true;
  lastAIReportAt = now;

    try {

        let overallHealth;

const moisture = Number(latestSensorData.moisture);

const crop =
String(latestSensorData.prediction || "").toLowerCase();

const rule =
cropRules[crop] || {
    dry: 40,
    optimal: 60,
    veryWet: 85
};

if (
    latestSensorData.recommendation.includes("Waterlogging") ||
    latestSensorData.recommendation.includes("Stop irrigation") ||
    latestSensorData.recommendation.includes("Stop Irrigation")
){
    overallHealth = "High Risk 🔴";
}
else if(
    latestSensorData.diseasePrediction !== "Healthy"
){
    overallHealth = "High Risk 🔴";
}
else if(
    moisture >= rule.dry &&
    moisture <= rule.optimal
){
    overallHealth = "Healthy 🟢";
}
else{
    overallHealth = "Moderate Risk 🟡";
}

console.log("Disease:", latestSensorData.diseasePrediction);
console.log("Recommendation:", latestSensorData.recommendation);
console.log("Overall Health:", overallHealth);

        latestAIReport = await generateCropHealthReport({

            crop: latestSensorData.prediction,
            cropConfidence: 100,

            overallHealth: overallHealth,

            sensorDisease: latestSensorData.diseasePrediction,

sensorConfidence: latestSensorData.diseaseConfidence,

            leafDisease: "Not Available",
            leafConfidence: "N/A",
            leafSeverity: "N/A",

            temperature: latestSensorData.temperature,
            humidity: latestSensorData.humidity,
            moisture: latestSensorData.moisture,
            rainfall: latestSensorData.expectedRainfall,
            region: activeCity,

            recommendation: latestSensorData.recommendation

        });

        healthScore = 100;

// Temperature
if (latestSensorData.temperature > 35)
    healthScore -= 10;

if (latestSensorData.humidity > 80)
    healthScore -= 10;

if (latestSensorData.moisture > 70)
    healthScore -= 10;

// Disease
if (latestSensorData.diseasePrediction === "Fungal Risk")
    healthScore -= 20;

// Rain
if (latestSensorData.rainProbability > 70)
    healthScore -= 10;

healthScore = Math.max(0, healthScore);

healthStatus = "EXCELLENT";

if (healthScore < 90)
    healthStatus = "GOOD";

if (healthScore < 75)
    healthStatus = "MODERATE";

if (healthScore < 60)
    healthStatus = "HIGH RISK";

latestDailyInsights = await generateDailyFarmInsights({

    avgTemperature: latestSensorData.temperature,

    avgHumidity: latestSensorData.humidity,

    avgMoisture: latestSensorData.moisture,

    maxTemperature: latestSensorData.temperature,

    minTemperature: latestSensorData.temperature,

    maxHumidity: latestSensorData.humidity,

    minHumidity: latestSensorData.humidity,

    crop: latestSensorData.prediction,

    disease: latestSensorData.diseasePrediction,

    rainProbability: latestSensorData.rainProbability,

    expectedRainfall: latestSensorData.expectedRainfall,

    healthScore: healthScore,

    healthStatus: healthStatus

});

console.log("📊 Daily AI Insights Generated");

        lastAIUpdate = new Date().toLocaleTimeString();

        console.log("🤖 AI Report Refreshed");

    } catch (err) {

        console.error("AI Refresh Error:", err);

    } finally {

      aiReportInProgress = false;

    }

}
// Generate first report when server starts
refreshAIReport();

// Refresh every 60 seconds
setInterval(refreshAIReport, 60000);
// START SERVER
server.listen(PORT, "0.0.0.0", () =>
{
  console.log(
    `🌱 SoilIQ server running at http://localhost:${PORT}`
  );
});

app.post("/api/chat", async (req, res) => {

    try {

        const { question, language } = req.body;
        const selectedLanguage = language || "en";

        if (!question) {

            return res.status(400).json({
                error: "Question is required."
            });

        }

        const answer = await generateFarmChatResponse(

    question,

    {
        crop: latestSensorData.prediction,
        temperature: latestSensorData.temperature,
        humidity: latestSensorData.humidity,
        moisture: latestSensorData.moisture,
        disease: latestSensorData.diseasePrediction,
        healthScore: healthScore,
        healthStatus: healthStatus,
        rainProbability: latestSensorData.rainProbability,
        expectedRainfall: latestSensorData.expectedRainfall,
        recommendation: latestSensorData.recommendation,
        language: selectedLanguage
    }

);

        res.json({
            answer
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            error: "Chatbot failed."
        });

    }

});

app.post("/api/chart-explanation", async (req, res) => {

    try {

        const {
    chartType,
    chartData,
    language
} = req.body;

        if (!chartType || !chartData) {

            return res.status(400).json({
                error: "Chart type and chart data are required."
            });

        }

        const answer = await generateChartExplanation(
    chartType,
    chartData,
    language
);

        res.json({
            answer
        });

    }
    catch (err) {

        console.error("❌ Chart Explanation Error:", err);

        res.status(500).json({
            error: "Chart explanation failed."
        });

    }

});