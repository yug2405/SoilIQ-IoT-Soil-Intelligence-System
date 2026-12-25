const PDFDocument = require("pdfkit");

const sections = require("./pdfSections");

const styles = require("./pdfStyles");

function generatePDF(res,data){

    data.reportId = "SIQ-" + Date.now();

    const doc = new PDFDocument({

        size:"A4",

        margin:styles.margin

    });

    res.setHeader(

        "Content-Type",

        "application/pdf"

    );

    res.setHeader(

        "Content-Disposition",

        "attachment; filename=SoilIQ_Report.pdf"

    );

    doc.pipe(res);

    sections.header(doc,data);

    sections.reportDetails(doc,data);

    sections.crop(doc,data);

    sections.disease(doc,data);

    sections.environment(doc,data);

    sections.irrigation(doc,data);

    sections.aiReport(doc,data);

    doc.end();

}

module.exports=generatePDF;