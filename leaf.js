// =========================
// Camera Support
// =========================

let stream = null;

function isMobile() {
    return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

// 📷 Open Camera
async function openCamera() {

    console.log("Open Camera Clicked");
    console.log("isMobile =", isMobile());
    console.log("mediaDevices =", navigator.mediaDevices);

    // Mobile → Native Camera
    if (isMobile()) {

        const input = document.getElementById("leafImage");

        input.setAttribute("capture", "environment");

        input.click();

        return;
    }

    // Desktop → Webcam
    try {

        stream = await navigator.mediaDevices.getUserMedia({
            video: true
        });

        document.getElementById("cameraModal").style.display = "flex";

        document.getElementById("cameraVideo").srcObject = stream;

    }
    catch (err) {

        console.error(err);

        alert("Unable to access webcam.");

    }

}

// 🖼 Upload Image
function openGallery() {

    const input = document.getElementById("leafImage");

    input.removeAttribute("capture");

    input.click();

}

// ❌ Close Camera
function closeCamera() {

    if (stream) {

        stream.getTracks().forEach(track => track.stop());

        stream = null;

    }

    document.getElementById("cameraModal").style.display = "none";

}

// 📸 Capture Photo (Desktop only)
function capturePhoto() {

    const video = document.getElementById("cameraVideo");

    const canvas = document.getElementById("cameraCanvas");

    const ctx = canvas.getContext("2d");

    canvas.width = video.videoWidth;

    canvas.height = video.videoHeight;

    ctx.drawImage(video, 0, 0);

    canvas.toBlob(blob => {

        const file = new File(
            [blob],
            "camera.jpg",
            {
                type: "image/jpeg"
            }
        );

        const dt = new DataTransfer();

        dt.items.add(file);

        document.getElementById("leafImage").files = dt.files;

        const preview = document.getElementById("leafPreview");

        preview.src = URL.createObjectURL(file);

        preview.style.display = "block";

        closeCamera();

        // Automatically predict
        predictLeafDisease();

    }, "image/jpeg", 0.95);

}

// Preview after selecting image


async function predictLeafDisease() {

    const file = document.getElementById("leafImage").files[0];

    if (!file) {
        alert("Please select an image.");
        return;
    }

    const formData = new FormData();
    document.getElementById("leafDiseaseName").textContent = "Analyzing...";
document.getElementById("leafConfidence").textContent = "--";
document.getElementById("leafSeverity").textContent = "--";
document.getElementById("leafTreatment").innerHTML = "";
document.getElementById("leafPrevention").innerHTML = "";
    formData.append("image", file);

    try {

        const response = await fetch("/api/predict-leaf", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!data.success) {
            alert(data.error);
            return;
        }

        // Diagnosis status
const diagnosisStatus =
    document.getElementById("leafDiagnosisStatus");

if (diagnosisStatus) {
    diagnosisStatus.textContent = "Analysis Complete";
    diagnosisStatus.style.color = "#16803c";
}

        // Crop
document.getElementById("leafCrop").textContent =
    data.crop;

// Disease
document.getElementById("leafDiseaseName").textContent =
    data.disease;

document.getElementById("leafDiseaseHeader").textContent =
    data.disease;

// Confidence
document.getElementById("leafConfidence").textContent =
    Number(data.confidence).toFixed(2) + "%";

// Severity
const severity = document.getElementById("leafSeverity");

severity.textContent = data.severity;

severity.style.fontWeight = "bold";

switch(data.severity){

case "High":
    severity.style.color="#d32f2f";
    break;

case "Medium":
    severity.style.color="#f57c00";
    break;

case "Low":
    severity.style.color="#388e3c";
    break;

case "None":
    severity.style.color="#2e7d32";
    break;

default:
    severity.style.color="#333";
}

// Treatment
document.getElementById("leafTreatment").innerHTML =
    "<ul><li>" +
    data.treatment.join("</li><li>") +
    "</li></ul>";



// Prevention
document.getElementById("leafPrevention").innerHTML =
    "<ul><li>" +
    data.prevention.join("</li><li>") +
    "</li></ul>";

// AI Report
// ==========================================
// AI REPORT - PROFESSIONAL FORMAT
// ==========================================

const copilotReport = document.getElementById("copilotReport");

const report = data.aiReport || "AI analysis is not available.";

const formattedReport = report
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")

    // Main title
    .replace(
        /🍃?\s*Leaf AI Expert Report:?/gi,
        "<div class='leaf-report-title'>🍃 Leaf AI Expert Report</div>"
    )

    // Sections
    .replace(
        /Disease Summary:/gi,
        "<div class='leaf-report-heading'>🦠 Disease Summary</div>"
    )
    .replace(
        /Possible Cause:/gi,
        "<div class='leaf-report-heading'>🔬 Possible Cause</div>"
    )
    .replace(
        /Treatment Plan:/gi,
        "<div class='leaf-report-heading'>💊 Treatment Plan</div>"
    )
    .replace(
        /Prevention Tips:/gi,
        "<div class='leaf-report-heading'>🛡️ Prevention Tips</div>"
    )
    .replace(
        /Expected Recovery:/gi,
        "<div class='leaf-report-heading'>⏱️ Expected Recovery</div>"
    )

    // Convert new lines
    .replace(/\n/g, "<br>")

    // Convert bullet characters
    .replace(/•\s*/g, "<br>• ");

copilotReport.innerHTML = `
    <div class="leaf-ai-report-content">
        ${formattedReport}
    </div>
`;

    } catch (err) {
        console.error(err);
        alert("Unable to connect to server.");
    }
}

function speakReport() {

    const report =
        document.getElementById("copilotReport").innerText;

    if (
        report === "Waiting for AI analysis..." ||
        report.trim() === ""
    ) {
        alert("Please generate the AI report first.");
        return;
    }

    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(report);

    speech.lang = "en-US";
    speech.rate = 0.95;
    speech.pitch = 1;
    speech.volume = 1;

    speechSynthesis.speak(speech);
}