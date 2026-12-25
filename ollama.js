console.log("🚀 NEW ollama.js loaded");

async function generateCropHealthReport(data) {
  try {

    console.log("🤖 Calling Ollama REST API...");

    const prompt = `
You are SoilIQ Copilot, an expert AI agricultural advisor.

Analyse the farm data and generate a concise report.

=================================================
🌾 CROP INFORMATION
=================================================

Crop:
${data.crop || "Unknown"}

Crop Confidence:
${data.cropConfidence || "N/A"}%

=================================================
🦠 SENSOR DISEASE PREDICTION
=================================================

Disease:
${data.sensorDisease || data.disease || "Not Available"}

Confidence:
${data.sensorConfidence || data.diseaseConfidence || "N/A"}%

=================================================
🌦 ENVIRONMENT
=================================================

Region:
${data.region || "Not Available"}

Temperature:
${data.temperature} °C

Humidity:
${data.humidity} %

Soil Moisture:
${data.moisture} %

Expected Rainfall:
${data.rainfall} mm

=================================================
💧 SMART IRRIGATION
=================================================

Official Irrigation Decision:
${data.recommendation}

=================================================
🩺 OVERALL HEALTH
=================================================

Official Overall Health Status:
${data.overallHealth}

=================================================

Return ONLY the following report.

🌱 SoilIQ AI Farm Health Report

Overall Health Status:
${data.overallHealth}

Crop Summary:
<One short sentence>

Environmental Analysis:
<One short sentence>

Regional Weather Impact:
<One short sentence explaining how the regional weather affects the farm and crop>

Irrigation Decision:
<Copy the Official Irrigation Decision exactly>

Recommended Actions:
Action 1
Action 2
Action 3

Rules:

- Maximum 150 words.
- Keep every heading exactly as written above.
- Put each heading on its own line.
- Put every answer on a new line.
- Keep Recommended Actions as exactly 3 separate lines.
- Do NOT add any extra headings.
- Do NOT add explanations outside the report.
- Use simple language suitable for farmers.
- Use ONLY the information provided above.
- Explain how the regional temperature, humidity, rainfall, and forecast affect crop growth, disease risk, soil moisture, or field work.
- Do not invent weather conditions or crop symptoms.
- Never mention leaf disease or leaf analysis.
- Never change the Overall Health Status.
- Never change the Official Irrigation Decision.
- Never contradict the Overall Health Status.
- Never contradict the Irrigation Decision.
- If Overall Health Status is Healthy 🟢, explain why it is healthy.
- If Overall Health Status is Moderate Risk 🟡, explain the moderate risks.
- If Overall Health Status is High Risk 🔴, explain the high-risk factors.
- If Overall Health Status is Critical 🔴, explain the critical condition.
`;

    const response = await fetch("http://127.0.0.1:11434/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama3.2:3b",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        stream: false,

options: {
    temperature: 0.1,
    num_predict: 300
},
      }),
    });

    const result = await response.json();

    return result.message.content;

  } catch (err) {

    console.error("❌ Ollama REST API Error:", err);

    return "AI Advisor unavailable.";

  }
}

async function generateLeafReport(data) {

    try {

        console.log("🍃 Generating Leaf AI Report...");

        const prompt = `
You are Leaf AI Expert.

Analyse ONLY the uploaded leaf disease.

Crop:
${data.crop}

Disease:
${data.leafDisease}

Confidence:
${data.leafConfidence}%

Severity:
${data.leafSeverity}

Treatment:
${(data.treatment || []).join(", ")}

Prevention:
${(data.prevention || []).join(", ")}

Return ONLY in this format:

🍃 Leaf AI Expert Report

Disease Summary:
(2 lines)

Possible Cause:
(2 lines)

Treatment Plan:
• Point 1
• Point 2
• Point 3

Prevention Tips:
• Point 1
• Point 2
• Point 3

Expected Recovery:
(1 line)
`;

        const response = await fetch("http://127.0.0.1:11434/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "llama3.2:3b",
                messages: [
                    {
                        role: "user",
                        content: prompt,
                    },
                ],
                stream: false,
            }),
        });

        const result = await response.json();

        return result.message.content;

    }
    catch(err){

        console.error(err);

        return "Leaf AI unavailable.";

    }

}

async function generateFarmChatResponse(question, data) {

    try {

        const selectedLanguage = data.language || "en";

const languageName = {
    en: "English",
    hi: "Hindi",
    mr: "Marathi",
    gu: "Gujarati"
}[selectedLanguage] || "English";

        // ==========================================
        // Detect User Intent
        // ==========================================

        const q = question.toLowerCase();

        const dashboardQuestions = [
    "dashboard",
    "dash board",
    "cards",
    "card",
    "chart",
    "charts",
    "graph",
    "graphs",
    "dashboard explain",
    "explain dashboard",
    "dashboard samjhao",
    "dashboard batao"
];

if (dashboardQuestions.some(word => q.includes(word))) {
    return generateDashboardExplanation(data);
}

        let focusInstruction = "";

        if (
    q.includes("disease") ||
    q.includes("risk") ||
    q.includes("fungal") ||
    q.includes("drought") ||
    q.includes("root rot") ||
    q.includes("heat stress") ||
    q.includes("bimari") ||
    q.includes("बीमारी") ||
    q.includes("rog") ||
    q.includes("रोग")
) {

            focusInstruction = `
The farmer is asking about the CURRENT DISEASE.

Explain ONLY:

- Current disease
- Why it occurred
- Possible impact
- Recommendation

Do NOT discuss unrelated topics.
`;

        }

        else if (
    q.includes("irrig") ||
    q.includes("water") ||
    q.includes("paani") ||
    q.includes("पानी") ||
    q.includes("sinchai") ||
    q.includes("सिंचाई")
) {

            focusInstruction = `
The farmer is asking about IRRIGATION.

Explain:

- Whether irrigation is required
- Why
- Use soil moisture
- Rainfall
- Current recommendation
`;

        }

        else if (
    q.includes("weather") ||
    q.includes("rain") ||
    q.includes("temperature") ||
    q.includes("humidity") ||
    q.includes("mausam") ||
    q.includes("मौसम") ||
    q.includes("baarish") ||
    q.includes("बारिश")
) {

            focusInstruction = `
The farmer is asking about WEATHER.

Explain ONLY how today's weather affects the crop.

Mention rainfall whenever useful.
`;

        }

        else if (
    q.includes("health") ||
    q.includes("healthy") ||
    q.includes("unhealthy") ||
    q.includes("swasth") ||
    q.includes("स्वस्थ") ||
    q.includes("bimar") ||
    q.includes("बीमार")
) {

            focusInstruction = `
The farmer is asking about OVERALL FARM HEALTH.

Explain:

- Overall health
- Disease
- Soil moisture
- Temperature
- Humidity
- Recommendation
`;

        }

        

        else {

            focusInstruction = `
Answer using all available farm data.
`;

        }

        // ==========================================
        // Prompt
        // ==========================================

        const prompt = `
You are SoilIQ AI Farm Assistant.

You are an expert Agriculture Scientist with knowledge of crop management,
soil science, irrigation, plant diseases and weather analysis.

Your job is to explain ONLY the live farm data provided by SoilIQ.

Never guess.
Never invent facts.
Never create new sensor values.
Never change the ML disease prediction.

If information is not available, clearly say:
"I cannot determine this from the available farm data."

You are talking directly to an Indian farmer.

The farmer has selected the following language:

${languageName}

IMPORTANT LANGUAGE RULE:

ALWAYS reply completely in ${languageName}.

The selected language has ABSOLUTE priority over the language of the question.

- If selected language is English, reply completely in English.
- If selected language is Hindi, reply completely in Hindi.
- If selected language is Marathi, reply completely in Marathi.
- If selected language is Gujarati, reply completely in Gujarati.

DO NOT reply in English when Marathi, Hindi, or Gujarati is selected.

DO NOT choose the response language based on the farmer's question.

DO NOT switch languages during the answer.
Use simple, natural language suitable for an Indian farmer.

Keep technical agricultural terms such as:
crop, soil moisture, temperature, humidity, irrigation
when they are easier to understand in English.

Do not randomly mix languages.
- Never mix Hindi script and English script in the same sentence unless the user used Hindi script.
- For Hinglish, write everything in English letters only.
- Use natural words like "crop", "soil moisture", "temperature", "humidity", "irrigation" instead of translating every technical term.
- Make the conversation sound like an experienced Indian agriculture expert talking to a farmer.

You are connected to LIVE farm sensors.

IMPORTANT:

- The disease prediction below is the FINAL prediction from the ML model.
- Never contradict it.
- Never say "Healthy" if Disease Prediction is not Healthy.
- Never invent values.
- Use ONLY the live data below.

================================================

LIVE FARM DATA

================================================

Crop:
${data.crop}

Temperature:
${data.temperature} °C

Humidity:
${data.humidity} %

Soil Moisture:
${data.moisture} %

FINAL Disease Prediction:
${data.disease}

Overall Health:
${data.healthStatus}

Health Score:
${data.healthScore}

Rain Probability:
${data.rainProbability} %

Expected Rainfall:
${data.expectedRainfall} mm

Current Recommendation:
${data.recommendation}



================================================

QUESTION CONTEXT

================================================

${focusInstruction}

================================================

Farmer Question:

${question}

================================================

Rules:

- Maximum 120 words.
- Use ONLY the LIVE FARM DATA.
- Never invent sensor values.
- Never contradict the FINAL Disease Prediction.
- Never change the Disease Prediction.
- Never change the Health Status.
- Never say the farm is healthy only because the Health Score is high.
- Disease Prediction always represents the current crop condition.
- Explain Health Score and Disease Prediction separately.
- If Disease Prediction is not Healthy, clearly mention that the crop currently requires attention.

- ALWAYS reply completely in ${languageName}.
- The selected language has ABSOLUTE priority.
- Do NOT reply in English unless ${languageName} is English.
- Do NOT switch languages.
- Keep the answer simple and farmer-friendly.

- Keep answers in 3–5 short sentences.
- Do NOT write long paragraphs.
- Mention actual sensor values whenever relevant.
- Explain the reason first.
- Then explain the impact.
- End with one practical recommendation.

- If Disease Prediction is "Healthy", explain why the crop is healthy.
- If Disease Prediction is "Drought Stress", explain the drought stress.
- If Disease Prediction is "Heat Stress", explain the heat stress.
- If Disease Prediction is "Fungal Risk", explain the fungal risk.
- If Disease Prediction is "Root Rot Risk", explain the root rot risk.
`;

        const response = await fetch(
            "http://127.0.0.1:11434/api/chat",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({

                    model: "llama3.2:3b",

                    messages: [
                        {
                            role: "user",
                            content: prompt
                        }
                    ],

                    stream: false,

                    options: {

                        temperature: 0.1,
                        num_predict: 220

                    }

                })

            }
        );

        const result = await response.json();

        return result.message.content;

    }

    catch (err) {

        console.error(err);

        return "Sorry, I couldn't answer your question right now.";

    }

}

async function generateChartExplanation(
    chartType,
    chartData,
    language
) {

    try {
        const selectedLanguage = language || "en";

        console.log("📊 Generating AI Chart Explanation...");
        console.log("Chart:", chartType);

        let chartInstructions = "";
        let outputTitle = "";

        // ==========================================
        // SOIL MOISTURE
        // ==========================================

        if (chartType === "Soil Moisture") {

            outputTitle = "📊 Soil Moisture Analysis";

            chartInstructions = `
Analyze:

1. Overall moisture trend:
   - Increasing, decreasing, stable, or fluctuating.

2. Historical range:
   - Actual minimum.
   - Actual maximum.

3. Recent trend:
   - Look ONLY at the LAST 5 recorded readings.
   - Do NOT use older readings for this section.
   - Mention the latest recorded value.

4. Farm meaning:
   - Explain what the moisture pattern indicates.
   - Do not assume drought or excess moisture unless supported by the data.

5. Recommendation:
   - Give ONE practical recommendation based ONLY on the chart.
`;
        }

        // ==========================================
        // TEMPERATURE
        // ==========================================

        else if (chartType === "Temperature") {

            outputTitle = "📊 Temperature Analysis";

            chartInstructions = `
Analyze:

1. Overall temperature trend:
   - Increasing, decreasing, stable, or fluctuating.

2. Historical range:
   - Actual minimum temperature.
   - Actual maximum temperature.

3. Recent trend:
   - Look ONLY at the LAST 5 recorded readings.
   - Mention the latest temperature.

4. Farm meaning:
   - Explain what the temperature pattern means for the crop.
   - Do not assume heat stress or cold stress unless clearly supported by the data.

5. Recommendation:
   - Give ONE practical recommendation based ONLY on the temperature data.
`;
        }

        // ==========================================
        // HUMIDITY
        // ==========================================

        else if (chartType === "Humidity") {

            outputTitle = "📊 Humidity Analysis";

            chartInstructions = `
Analyze:

1. Overall humidity trend:
   - Increasing, decreasing, stable, or fluctuating.

2. Historical range:
   - Actual minimum humidity.
   - Actual maximum humidity.

3. Recent trend:
   - Look ONLY at the LAST 5 recorded readings.
   - Mention the latest humidity.

4. Farm meaning:
   - Explain what the humidity pattern means for the crop.
   - Do not assume fungal disease or other problems unless supported by the data.

5. Recommendation:
   - Give ONE practical recommendation based ONLY on the humidity data.
`;
        }

        // ==========================================
        // SOIL RAW
        // ==========================================

        else if (chartType === "Soil RAW") {

            outputTitle = "📊 Soil RAW Analysis";

            chartInstructions = `
Analyze:

1. Overall RAW sensor trend:
   - Increasing, decreasing, stable, or fluctuating.

2. Historical range:
   - Actual minimum RAW value.
   - Actual maximum RAW value.

3. Recent trend:
   - Look ONLY at the LAST 5 recorded readings.
   - Mention the latest RAW value.

4. Farm meaning:
   - Explain what the observed RAW sensor pattern shows.
   - Do not directly convert RAW values into moisture percentages.
   - Do not invent calibration information.

5. Recommendation:
   - Give ONE practical recommendation based ONLY on the RAW sensor data.
`;
        }

        // ==========================================
        // UNKNOWN CHART
        // ==========================================

        else {

            outputTitle = "📊 Chart Analysis";

            chartInstructions = `
Analyze the provided chart data.

Explain:
1. Overall trend.
2. Minimum and maximum.
3. Recent trend using ONLY the last 5 readings.
4. What the observed pattern means.
5. One practical recommendation.
`;
        }


        const values = chartData
    .map(item => Number(item[chartType === "Soil Moisture" ? "moisture" :
                              chartType === "Temperature" ? "temperature" :
                              chartType === "Humidity" ? "humidity" :
                              "soilRaw"]))
    .filter(value => !isNaN(value));

const firstValue = values[0];
const latestValue = values[values.length - 1];

const minValue = Math.min(...values);
const maxValue = Math.max(...values);

const last5 = values.slice(-5);

// ==========================================
// SMART RECENT TREND — LAST 5 READINGS
// ==========================================

let recentTrend = "stable";

let increasingCount = 0;
let decreasingCount = 0;

for (let i = 1; i < last5.length; i++) {

    const difference = last5[i] - last5[i - 1];

    // Ignore very small sensor variations
    if (Math.abs(difference) <= 0.5) {
        continue;
    }

    if (difference > 0) {
        increasingCount++;
    }
    else if (difference < 0) {
        decreasingCount++;
    }
}

// Decide recent trend
if (
    increasingCount > 0 &&
    decreasingCount > 0
) {

    recentTrend = "fluctuating";

}
else if (increasingCount > decreasingCount) {

    recentTrend = "increasing";

}
else if (decreasingCount > increasingCount) {

    recentTrend = "decreasing";

}
else {

    recentTrend = "stable";

}

console.log("📊 Recent 5 Values:", last5);
console.log("📊 Recent Trend:", recentTrend);

let overallTrend = "stable";

// Count direction changes
let directionChanges = 0;

for (let i = 1; i < values.length - 1; i++) {

    const previousDiff = values[i] - values[i - 1];
    const nextDiff = values[i + 1] - values[i];

    if (
        (previousDiff > 1 && nextDiff < -1) ||
        (previousDiff < -1 && nextDiff > 1)
    ) {
        directionChanges++;
    }
}

// Large range compared with starting value
const overallRange = maxValue - minValue;

if (directionChanges >= 2 && overallRange > 5) {

    overallTrend = "fluctuating";

}
else {

    const overallDifference = latestValue - firstValue;

    if (Math.abs(overallDifference) <= 1) {
        overallTrend = "stable";
    }
    else if (overallDifference > 1) {
        overallTrend = "increasing";
    }
    else {
        overallTrend = "decreasing";
    }

}



console.log("📊 Calculated Trend:", overallTrend);
console.log("📊 Recent Trend:", recentTrend);
console.log("📊 Min:", minValue);
console.log("📊 Max:", maxValue);
console.log("📊 Latest:", latestValue);
        // ==========================================
        // AI PROMPT
        // ==========================================

        const prompt = `
You are SoilIQ AI Chart Analyst.

The farmer wants to understand a farm sensor chart.

The farmer has selected the following language:

${selectedLanguage}

IMPORTANT LANGUAGE RULE:

Always reply in the SELECTED LANGUAGE.

- If selected language is "en", reply in English.
- If selected language is "hi", reply in Hindi.
- If selected language is "mr", reply in Marathi.
- If selected language is "gu", reply in Gujarati.

The selected language has priority over the language of the question.

Use simple, natural language suitable for an Indian farmer.

Do not randomly mix languages.

Keep important technical terms such as:
soil moisture, temperature, humidity, sensor readings
when they are easier to understand in English.

Do not invent any values.
Use ONLY the supplied historical chart data.

Analyze ONLY the historical chart data provided below.

================================================
CHART INFORMATION
================================================

Chart Type:
${chartType}

Historical Chart Data:
${JSON.stringify(chartData)}

================================================
ANALYSIS REQUIRED
================================================

${chartInstructions}

================================================
IMPORTANT RULES
================================================

- Use ONLY the provided chart data.
- Never invent sensor values.
- Never assume missing values.
- Never assume weather conditions.
- Never assume rainfall.
- Never assume disease.
- Never assume irrigation.
- Never assume crop stress unless the chart data clearly supports it.

- Compare the first recorded value with the latest recorded value.
- Also examine the LAST 5 readings separately.
- For the Recent Trend section, use ONLY the LAST 5 readings.
- The final record is the latest recorded value.

- If values move up and down significantly, describe the trend as fluctuating.
- Do NOT call a chart increasing just because the final value is high.
- Do NOT call a chart decreasing just because the final value is low.
- If values remain within a small range, describe the trend as stable.
- If the latest readings mostly increase, describe the recent trend as increasing.
- If the latest readings mostly decrease, describe the recent trend as decreasing.
- If the latest readings repeatedly move up and down, describe the recent trend as fluctuating.

- Clearly distinguish the historical trend from the recent trend.
- Mention the actual minimum and maximum values.
- Mention the latest recorded value when relevant.

TEMPERATURE RULES:

- If temperature changes only slightly across the readings, describe it as stable.
- Do NOT call small sensor variations "fluctuating".
- Do NOT claim heat stress or cold stress unless the provided data clearly supports it.

HUMIDITY RULES:

- Compare the latest 5 humidity readings numerically.
- If they mostly decrease, say the recent humidity is decreasing.
- If they mostly increase, say the recent humidity is increasing.
- If they repeatedly move up and down, say the recent humidity is fluctuating.
- Do NOT assume fungal disease from humidity alone.

SOIL MOISTURE RULES:

- Clearly distinguish historical moisture range from the latest readings.
- Do NOT call the soil "drying out" unless the latest readings show a decreasing trend.
- Do NOT call the soil "overwatered" unless the chart data clearly supports that conclusion.
- If moisture changes between very low and very high values, explicitly describe the large fluctuation.

SOIL RAW RULES:

- Soil RAW is a raw sensor reading.
- Do NOT interpret Soil RAW as crop health.
- Do NOT say the crop is healthy or unhealthy from Soil RAW alone.
- Do NOT convert Soil RAW into moisture percentage.
- Do NOT assume a specific RAW value represents a specific moisture level.
- If RAW moves high → low → high, describe it as fluctuating.
- Do NOT call RAW "increasing" simply because the latest value is high.
- Do NOT call RAW "decreasing" simply because the latest value is low.

- Do not use information from other dashboard cards.
- Do not use current sensor values outside the provided chart data.
- Keep the explanation factual and conservative.
- Maximum 120 words.
- Use simple farmer-friendly language.
- Keep every section short.

Return ONLY in this format:

${outputTitle}

📈 Trend
• <one short explanation>

📉 Range
• <minimum and maximum>

🕐 Recent Trend
• <explanation based ONLY on the last 5 readings>

⚠️ Farm Meaning
• <what the observed pattern means>

✅ Recommendation
• <one practical recommendation>
`;

        // ==========================================
        // CALL OLLAMA
        // ==========================================

        console.log("🌐 CHART SELECTED LANGUAGE:", selectedLanguage);
console.log("🌐 CHART PROMPT LANGUAGE:", selectedLanguage);

        const response = await fetch(
            "http://127.0.0.1:11434/api/chat",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    model: "llama3.2:3b",

                    messages: [
                        {
                            role: "user",
                            content: prompt
                        }
                    ],

                    stream: false,

                    options: {

                        temperature: 0.1,

                        num_predict: 350

                    }

                })

            }
        );

        const result = await response.json();

        console.log("===== CHART AI RESPONSE =====");

        console.log(result.message.content);

        console.log("=============================");

        return result.message.content;

    }

    catch (err) {

        console.error(
            "❌ Chart AI Error:",
            err
        );

        return "Unable to analyze the chart right now.";

    }

}

async function generateDashboardExplanation(data) {

    try {

        const prompt = `
You are SoilIQ AI.

The farmer wants to understand the dashboard.

You are SoilIQ Dashboard AI.

Use ONLY the live farm data below.

LIVE FARM DATA

Crop: ${data.crop}

Disease: ${data.disease}

Health Score: ${data.healthScore}

Overall Health: ${data.healthStatus}

Temperature: ${data.temperature} °C

Humidity: ${data.humidity} %

Soil Moisture: ${data.moisture} %

Rain Probability: ${data.rainProbability} %

Expected Rainfall: ${data.expectedRainfall} mm

Recommendation:
${data.recommendation}

Fill every JSON field using the LIVE FARM DATA.

Do NOT leave any field empty.

Do NOT return placeholders.

Do NOT explain the JSON.

Return ONLY the JSON object.

Return ONLY a JSON object.

The JSON MUST contain these keys.

{
  "cropPrediction":"Explain what crop prediction means and mention the current crop.",
  "diseasePrediction":"Explain the current disease and mention its current value.",
  "overallHealth":"Explain the health score and overall health status.",
  "soilMoisture":"Explain soil moisture and mention the current value.",
  "temperature":"Explain temperature and mention the current value.",
  "humidity":"Explain humidity and mention the current value.",
  "weatherForecast":"Explain rain probability and expected rainfall.",
  "recommendation":"Explain the current irrigation recommendation.",
  "summary":"Overall dashboard summary."
}

Fill every value with meaningful text.

Never leave any value empty.

Return ONLY JSON.

Rules:

Rules:

- Return JSON ONLY.
- Return ONLY valid JSON.
- No markdown.
- No explanation outside JSON.
- Every JSON field must contain ONLY ONE short sentence.
- Every JSON value must be maximum 20 words.
- Keep the total response under 150 words.
- Do NOT write long explanations.
- Do NOT repeat information.
- Use ONLY the LIVE FARM DATA.
- Never invent values.
- Reply in the SAME language as the user's question.
`;

        const response = await fetch(
            "http://127.0.0.1:11434/api/chat",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({

                    model: "llama3.2:3b",

                    messages: [
                        {
                            role: "user",
                            content: prompt
                        }
                    ],

                    stream: false,

                    options:{
                        temperature:0.1,
                        num_predict:600
                    }

                })
            }
        );

        const result = await response.json();

        console.log(result.message.content);

const text = result.message.content;


const start = text.indexOf("{");
const end = text.lastIndexOf("}");

const jsonString = text.substring(start, end + 1);

let fixedJson = jsonString.trim();

if (!fixedJson.endsWith("}")) {

    fixedJson += "}";

}

let dashboard;

try {

    dashboard = JSON.parse(fixedJson);

}
catch (err) {

    console.log("❌ Invalid JSON received from Ollama");
    console.log(jsonString);

    return `
❌ AI Dashboard Explanation could not be generated.

Please try again.
`;

}

return `
📊 SoilIQ Dashboard Explanation

🌱 Crop Prediction
• ${dashboard.cropPrediction}

🦠 Disease Prediction
• ${dashboard.diseasePrediction}

❤️ Overall Health
• ${dashboard.overallHealth}

💧 Soil Moisture
• ${dashboard.soilMoisture}

🌡 Temperature
• ${dashboard.temperature}

💨 Humidity
• ${dashboard.humidity}

🌧 Weather Forecast
• ${dashboard.weatherForecast}

🚰 Irrigation Recommendation
• ${dashboard.recommendation}

📌 Summary
• ${dashboard.summary}
`;

    }
    catch(err){

        console.error(err);

        return "Unable to explain dashboard.";

    }

}

module.exports = {

    generateCropHealthReport,
    generateDailyFarmInsights,
    generateLeafReport,
    generateFarmChatResponse,
    generateDashboardExplanation,
    generateChartExplanation

};

async function generateDailyFarmInsights(data){

    const prompt = `

You are an expert Agriculture Advisor.

Analyze today's farm data.

Farm Data:

Average Temperature: ${data.avgTemperature} °C
Average Humidity: ${data.avgHumidity} %
Average Soil Moisture: ${data.avgMoisture} %

Maximum Temperature: ${data.maxTemperature} °C
Minimum Temperature: ${data.minTemperature} °C

Maximum Humidity: ${data.maxHumidity} %
Minimum Humidity: ${data.minHumidity} %

Crop: ${data.crop}

Disease: ${data.disease}

Rain Probability: ${data.rainProbability} %

Expected Rainfall: ${data.expectedRainfall} mm

Health Score: ${data.healthScore}

Status: ${data.healthStatus}

Write ONLY in this exact format.

Observation 1:
<one sentence>

Observation 2:
<one sentence>

Observation 3:
<one sentence>

Recommendation 1:
<one sentence>

Recommendation 2:
<one sentence>

Recommendation 3:
<one sentence>

Summary:
<2 short sentences>

Rules:

- Do NOT return JSON.
- Do NOT return markdown.
- Do NOT use bullet points.
- Do NOT use numbering except the headings above.
- Use today's farm data only.
- Mention humidity, temperature, rainfall, soil moisture and disease whenever relevant.
- Keep every sentence short.

`;

    try {

    const response = await fetch(
        "http://127.0.0.1:11434/api/chat",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({

    model: "llama3.2:3b",

    messages: [

        {
            role: "user",
            content: prompt
        }

    ],

    stream: false,

    options:{

        temperature:0.1,

        num_predict:800

    }

})

        }
    );

    const result = await response.json();

    console.log("===== DAILY AI RAW RESPONSE =====");
console.log(result.message.content);
console.log("=================================");

const text = result.message.content.trim();

console.log("===== AI TEXT =====");
console.log(text);
console.log("===================");

const observations = [];
const recommendations = [];
let summary = "";

const lines = text
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.length > 0);

let mode = "";

for (const line of lines) {

    if (line.startsWith("Observation")) {
        mode = "observation";
        continue;
    }

    if (line.startsWith("Recommendation")) {
        mode = "recommendation";
        continue;
    }

    if (line.startsWith("Summary")) {
        mode = "summary";
        summary = line.replace("Summary:", "").trim();
        continue;
    }

    if (mode === "observation") {
        observations.push(line);
    }

    else if (mode === "recommendation") {
        recommendations.push(line);
    }

    else if (mode === "summary") {

        if(summary.length === 0)
            summary = line;
        else
            summary += " " + line;

    }

}

return {

    health_score: data.healthScore,

    status: data.healthStatus,

    observations,

    recommendations,

    summary

};

}
catch(err){

    console.error("❌ Daily Farm Insights Error:");

console.error(err);

    return {

    health_score: data.healthScore,

    status: data.healthStatus,

    observations: [
        "Unable to generate AI observations."
    ],

    recommendations: [
        "Continue regular farm monitoring."
    ],

    summary:
        "AI insights could not be generated."

};

}

}