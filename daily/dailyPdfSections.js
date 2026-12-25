const path = require("path");
const styles = require("../pdf/pdfStyles");

function header(doc, data){

    const logo = path.join(
        __dirname,
        "../pdf/assets",
        "soiliq-logo.png"
    );

    try{

        doc.image(
            logo,
            40,
            20,
            {
                width:55
            }
        );

    }
    catch(err){}

    doc
        .rect(
            0,
            0,
            styles.pageWidth,
            95
        )
        .fill(styles.primary);

    try{

        doc.image(
            logo,
            40,
            18,
            {
                width:55
            }
        );

    }
    catch(err){}

    doc
        .fillColor("white")
        .font("Helvetica-Bold")
        .fontSize(26)
        .text(
            "SoilIQ",
            110,
            25
        );

    doc
        .font("Helvetica")
        .fontSize(13)
        .text(
            "Daily Farm Summary Report",
            110,
            58
        );

    doc
        .fontSize(10)
        .text(
            new Date().toLocaleString(),
            410,
            30
        );

    doc.fillColor("black");

    doc.y = 120;

}

function dailySummary(doc, data){

    const left = styles.margin;
    const top = doc.y;
    const width = 515;
    const height = 235;

    // Main Card
    doc
        .roundedRect(
            left,
            top,
            width,
            height,
            8
        )
        .fillAndStroke(
            "#FFFFFF",
            styles.border
        );

    // Heading
    doc
        .fillColor(styles.primary)
        .font("Helvetica-Bold")
        .fontSize(18)
        .text(
            "TODAY'S FARM SUMMARY",
            left + 18,
            top + 18
        );

    // Divider
    doc
        .moveTo(left + 15, top + 50)
        .lineTo(left + width - 15, top + 50)
        .strokeColor("#E5E7EB")
        .stroke();

    const cards = [

        {
            title: "Total Readings",
            value: data.totalReadings
        },

        {
            title: "Avg Temperature",
            value: `${data.avgTemperature} °C`
        },

        {
            title: "Avg Humidity",
            value: `${data.avgHumidity} %`
        },

        {
            title: "Avg Moisture",
            value: `${data.avgMoisture} %`
        }

    ];

    const cardWidth = 220;
    const cardHeight = 65;

    const startX = left + 20;
    const startY = top + 70;

    cards.forEach((card, index) => {

        const x = startX + (index % 2) * 245;
        const y = startY + Math.floor(index / 2) * 85;

        doc
            .roundedRect(
                x,
                y,
                cardWidth,
                cardHeight,
                6
            )
            .fillAndStroke(
                "#FFFFFF",
                "#E5E7EB"
            );

        doc
            .fillColor("#666")
            .font("Helvetica")
            .fontSize(11)
            .text(
                card.title,
                x,
                y + 12,
                {
                    width: cardWidth,
                    align: "center"
                }
            );

        doc
            .fillColor(styles.primary)
            .font("Helvetica-Bold")
            .fontSize(24)
            .text(
                card.value,
                x,
                y + 35,
                {
                    width: cardWidth,
                    align: "center"
                }
            );

    });

    doc.y = top + height + 30;

}

function environment(doc, data){

    const left = styles.margin;
    const top = doc.y;
    const width = 515;
    const height = 185;

    // Card
    doc
        .roundedRect(
            left,
            top,
            width,
            height,
            8
        )
        .fillAndStroke(
            "#FFFFFF",
            styles.border
        );

    // Heading
    doc
        .fillColor(styles.primary)
        .font("Helvetica-Bold")
        .fontSize(18)
        .text(
            "DAILY STATISTICS",
            left + 18,
            top + 18
        );

    // Divider
    doc
        .moveTo(left + 15, top + 50)
        .lineTo(left + width - 15, top + 50)
        .strokeColor("#E5E7EB")
        .stroke();

    // Header
    let rowY = top + 70;

    doc
        .fillColor("#555")
        .font("Helvetica-Bold")
        .fontSize(11);

    doc.text("Parameter", left + 20, rowY);
    doc.text("Minimum", left + 180, rowY);
    doc.text("Average", left + 300, rowY);
    doc.text("Maximum", left + 420, rowY);

    rowY += 22;

    const stats = [

        [
            "Temperature",
            `${data.minTemperature} °C`,
            `${data.avgTemperature} °C`,
            `${data.maxTemperature} °C`
        ],

        [
            "Humidity",
            `${data.minHumidity} %`,
            `${data.avgHumidity} %`,
            `${data.maxHumidity} %`
        ],

        [
            "Moisture",
            `${data.minMoisture} %`,
            `${data.avgMoisture} %`,
            `${data.maxMoisture} %`
        ]

    ];

    stats.forEach(row => {

        doc
            .moveTo(left + 18, rowY - 5)
            .lineTo(left + width - 18, rowY - 5)
            .strokeColor("#F0F0F0")
            .stroke();

        doc
            .fillColor(styles.text)
            .font("Helvetica")
            .fontSize(11);

        doc.text(row[0], left + 20, rowY);
        doc.text(row[1], left + 180, rowY);
        doc.text(row[2], left + 300, rowY);
        doc.text(row[3], left + 420, rowY);

        rowY += 28;

    });

    doc.y = top + height + 20;

}

function farmOverview(doc, data){

    const left = styles.margin;
    const top = doc.y;
    const width = 515;
    const height = 220;

    doc
        .roundedRect(left, top, width, height, 8)
        .fillAndStroke("#FFFFFF", styles.border);

    doc
        .fillColor(styles.primary)
        .font("Helvetica-Bold")
        .fontSize(18)
        .text(
            "DAILY FARM OVERVIEW",
            left + 18,
            top + 18
        );

    doc
        .moveTo(left + 15, top + 50)
        .lineTo(left + width - 15, top + 50)
        .strokeColor("#E5E7EB")
        .stroke();

    const overview = [

        [
            "Temperature Trend",
            data.avgTemperature > 35 ? "High" : "Stable"
        ],

        [
            "Humidity Trend",
            data.avgHumidity > 80 ? "High" : "Normal"
        ],

        [
            "Moisture Status",
            data.avgMoisture < 35 ? "Low" : "Optimal"
        ],

        [
            "Data Samples",
            String(data.totalReadings)
        ],

        [
            "Average Climate",
            `${data.avgTemperature}°C / ${data.avgHumidity}%`
        ]

    ];

    let y = top + 82;

    overview.forEach(item => {

        doc
            .fillColor(styles.text)
            .font("Helvetica")
            .fontSize(11)
            .text(
                item[0],
                left + 20,
                y
            );

        let color = styles.success;

        if(
            item[1] === "High" ||
            item[1] === "Monitoring Recommended"
        ){
            color = styles.warning;
        }

        if(item[1] === "Low"){
            color = styles.danger;
        }

        doc
            .fillColor(color)
            .font("Helvetica-Bold")
            .text(
                item[1],
                left + 330,
                y
            );

        y += 27;

    });

    doc.y = top + height + 20;

}

function aiSummary(doc, data){

    const left = styles.margin;
    const top = doc.y;
    const width = 515;
    const height = 540;

    // Background Card
    doc
        .roundedRect(left, top, width, height, 8)
        .fillAndStroke("#FFFFFF", styles.border);

    // ===========================
    // Title
    // ===========================

    doc
        .fillColor(styles.primary)
        .font("Helvetica-Bold")
        .fontSize(18)
        .text(
            "AI DAILY FARM INSIGHTS",
            left + 18,
            top + 18
        );

    doc
        .moveTo(left + 18, top + 50)
        .lineTo(left + width - 18, top + 50)
        .strokeColor("#E5E7EB")
        .stroke();

    let y = top + 70;

    // ===========================
    // Health Score
    // ===========================

    const ai = data.aiInsights || {

    health_score: 75,

    status: "GOOD",

    observations: [
        "AI observations unavailable."
    ],

    recommendations: [
        "Continue regular farm monitoring."
    ],

    summary: "AI summary unavailable."

};

const score = ai.health_score;

const status = ai.status;

let badgeColor = styles.success;

if(status === "MODERATE"){

    badgeColor = styles.warning;

}

else if(status === "HIGH RISK"){

    badgeColor = styles.danger;

}

    doc
        .fillColor(styles.primary)
        .font("Helvetica-Bold")
        .fontSize(15)
        .text(
            "Farm Health Score",
            left + 20,
            y
        );

    // Progress Bar Background

    doc
        .roundedRect(
            left + 20,
            y + 28,
            320,
            14,
            7
        )
        .fill("#E5E7EB");

    // Progress Bar

    doc
        .roundedRect(
            left + 20,
            y + 28,
            score * 3.2,
            14,
            7
        )
        .fill(styles.success);

    doc
        .fillColor(styles.primary)
        .font("Helvetica-Bold")
        .fontSize(30)
        .text(
            `${score}/100`,
            left + 360,
            y + 10
        );

    // Status Badge

    doc
        .roundedRect(
            left + 360,
            y + 52,
            110,
            24,
            5
        )
        .fill(badgeColor);

    doc
        .fillColor("white")
        .font("Helvetica-Bold")
        .fontSize(11)
        .text(
            status,
            left + 360,
            y + 59,
            {
                width:110,
                align:"center"
            }
        );

    y += 95;

    // ===========================
    // AI Observations
    // ===========================

    doc
        .fillColor(styles.primary)
        .font("Helvetica-Bold")
        .fontSize(13)
        .text(
            "Today's AI Observations",
            left + 20,
            y
        );

    y += 24;

    const observations = ai.observations || [];

    observations.forEach(item => {

    const h = doc.heightOfString(
        "• " + item,
        {
            width:430
        }
    );

    doc
        .fillColor(styles.text)
        .font("Helvetica")
        .fontSize(10)
        .text(
            "• " + item,
            left + 25,
            y,
            {
                width:430,
                lineGap:2
            }
        );

    y += h + 8;

});

    y += 15;

    // ===========================
    // Recommendations
    // ===========================

    doc
        .fillColor(styles.primary)
        .font("Helvetica-Bold")
        .fontSize(13)
        .text(
            "Recommendations",
            left + 20,
            y
        );

    y += 25;

    const rec = ai.recommendations || [];

    rec.forEach(r => {

    const h = doc.heightOfString(
        "✓ " + r,
        {
            width:430
        }
    );

    doc
        .roundedRect(
            left + 20,
            y - 4,
            460,
            h + 12,
            5
        )
        .fill("#F4FFF4");

    doc
        .fillColor(styles.text)
        .font("Helvetica")
        .fontSize(10)
        .text(
            "✓ " + r,
            left + 30,
            y + 2,
            {
                width:430,
                lineGap:2
            }
        );

    y += h + 18;

});

    y += 12;

    // ===========================
    // AI Conclusion
    // ===========================

    doc
        .fillColor(styles.primary)
        .font("Helvetica-Bold")
        .fontSize(13)
        .text(
            "AI Conclusion",
            left + 20,
            y
        );

    y += 20;

    const summaryHeight = doc.heightOfString(
    ai.summary,
    {
        width:445,
        lineGap:4
    }
);

doc
.roundedRect(
    left + 20,
    y,
    470,
    summaryHeight + 30,
    6
)
.fill("#F8F9FA");

doc
.fillColor(styles.text)
.font("Helvetica")
.fontSize(10)
.text(
    ai.summary,
    left + 30,
    y + 15,
    {
        width:445,
        lineGap:4
    }
);

y += summaryHeight + 40;

    doc.y = top + height + 20;

}

function footer(doc){

    const pageHeight = doc.page.height;

    doc
        .moveTo(
            40,
            pageHeight-60
        )
        .lineTo(
            555,
            pageHeight-60
        )
        .strokeColor(styles.primary)
        .stroke();

    doc
        .fontSize(9)
        .fillColor("gray")
        .text(
            "Generated by SoilIQ AI Smart Agriculture Platform",
            40,
            pageHeight-45,
            {
                width:515,
                align:"center"
            }
        );

}

module.exports = {

    header,

    dailySummary,

    environment,

    farmOverview,

    aiSummary,

    footer

};