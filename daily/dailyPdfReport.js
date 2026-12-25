const PDFDocument = require("pdfkit");

const sections = require("./dailyPdfSections");
const styles = require("../pdf/pdfStyles");

function generateDailyPDF(res, data) {

    const doc = new PDFDocument({

        size: "A4",

        margin: styles.margin

    });

    res.setHeader(
        "Content-Type",
        "application/pdf"
    );

    res.setHeader(
        "Content-Disposition",
        "attachment; filename=SoilIQ_Daily_Report.pdf"
    );

    doc.pipe(res);

    // =========================
    // PAGE 1
    // =========================

    sections.header(doc, data);

    sections.dailySummary(doc, data);

    sections.environment(doc, data);

    sections.farmOverview(doc, data);

    // =========================
    // PAGE 2
    // =========================

    doc.addPage();

    sections.aiSummary(doc, data);

    sections.footer(doc);

    doc.end();

}

module.exports = generateDailyPDF;