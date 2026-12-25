# SoilIQ – IoT-Based Soil Intelligence System

An intelligent agriculture solution that combines IoT sensors, machine learning and weather data to support smarter irrigation and crop health monitoring.

## 🌱 Overview

SoilIQ is an IoT-based soil intelligence system designed to help farmers make better irrigation decisions using real-time environmental data and machine learning.

The system collects soil and environmental readings, analyses soil conditions, considers weather forecasts and provides recommendations to help avoid unnecessary irrigation.

It also includes machine learning-based soil condition prediction and crop disease detection features through a web-based dashboard.

## 🎯 Problem Statement

Traditional irrigation practices often depend on manual observation and fixed watering schedules. This can lead to unnecessary water consumption, inefficient irrigation and delayed identification of crop health issues.

SoilIQ aims to address these challenges through sensor-based monitoring, predictive analysis and weather-aware irrigation recommendations.

## ✨ Key Features

- Real-Time Soil Monitoring: Collects soil moisture and environmental readings using IoT sensors.
- Weather-Based Irrigation: Considers rainfall forecasts before recommending irrigation.
- Machine Learning: Uses trained models for soil condition prediction.
- Crop Disease Detection: Includes image-based leaf disease classification.
- Interactive Dashboard: Displays sensor readings, environmental conditions, predictions and analytics.
- Data Visualization: Helps users understand changing soil and environmental conditions.
- AI Assistant: Includes an AI-powered chatbot integration.
- Alerts and Recommendations: Provides information to support irrigation and crop monitoring decisions.

## 🏗️ System Architecture

SoilIQ consists of four main layers:

1. IoT Layer: ESP32 microcontroller connected to soil moisture and DHT22 temperature-humidity sensors.
2. Backend Layer: Node.js and Express handle application logic, API requests and sensor data communication.
3. Machine Learning Layer: Python-based models process soil data and perform crop disease classification.
4. Presentation Layer: A web dashboard displays sensor readings, weather information, predictions and recommendations.

## 🛠️ Technologies Used

| Category | Technologies |
|-----------|--------------|
| Programming | Python, JavaScript |
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | SQLite |
| IoT Hardware | ESP32, DHT22, Soil Moisture Sensor |
| Machine Learning | Scikit-learn, TensorFlow/Keras |
| Data Processing | Pandas, NumPy |
| Communication | REST API, Socket.IO |
| Weather Integration | OpenWeather API |
| Development Tools | VS Code, Jupyter Notebook |

## 📊 How It Works

1. Sensors collect soil moisture, temperature and humidity readings.
2. ESP32 sends the collected readings to the backend.
3. The backend processes and stores the incoming data.
4. Machine learning models analyse the available soil and crop information.
5. Weather information is considered before generating irrigation recommendations.
6. The dashboard displays the results and relevant insights.

For example, if soil moisture is low but rainfall is expected, the system can recommend avoiding immediate irrigation.

## 🧠 Machine Learning Modules

### Soil Condition Prediction
Uses soil and environmental parameters to predict soil conditions using trained machine learning models.

### Crop Disease Detection
Includes an image classification module for identifying crop leaf disease categories.

## 📁 Project Structure

```text
SoilIQ/
│
├── ai/                  # AI-related modules
├── daily/               # Daily data and related modules
├── leaf/                # Leaf detection interface
├── leaf_disease/        # Crop disease detection
├── soiliq_sensor/       # ESP32 sensor code
├── pdf/                 # Project documents
│
├── server.js            # Backend server
├── index.html           # Main dashboard
├── dashboard.js         # Dashboard functionality
├── script.js            # Frontend functionality
├── styles.css           # Dashboard styling
├── predict.py           # Prediction module
├── model.pkl            # Trained ML model
├── model_new.pkl        # Additional trained model
├── package.json         # Node.js dependencies
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- Python 3.x
- ESP32 development environment
- Required Python libraries
- OpenWeather API access for weather functionality

### 1. Clone the Repository

```bash
git clone https://github.com/yug2405/SoilIQ-IoT-Soil-Intelligence-System.git
cd SoilIQ-IoT-Soil-Intelligence-System
```

### 2. Install Node.js Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a local `.env` file and configure the required API credentials and settings.

**Never upload API keys or passwords to GitHub.**

### 4. Start the Backend

```bash
node server.js
```

### 5. Run the Dashboard

Open the dashboard through the local server in your browser.

Additional Python dependencies and hardware configuration may be required for the machine learning and IoT modules.

## 🚧 Project Status

SoilIQ is an academic project currently under development. The system integrates IoT monitoring, machine learning and weather-based decision support. Further field testing and deployment are planned.

## Project Documentation

- [Research Paper](docs/SoilIQ_Research_Paper.pdf)
- [Project Blackbook](docs/SoilIQ_Project_Blackbook.pdf)

## 🔮 Future Scope

- Integration of additional soil parameters such as pH.
- Improved prediction accuracy through expanded datasets.
- Field testing across different agricultural conditions.
- Support for additional crops and soil types.
- Improved weather-based irrigation planning.
- Wider deployment with multiple sensor zones.

## 👨‍💻 Project Information

Project: SoilIQ – IoT-Based Soil Intelligence System

Domain: Internet of Things, Machine Learning and Smart Agriculture

Institution: K. J. Somaiya Institute of Technology, Mumbai

Category: Agriculture and Animal Husbandry

---

Developed as an academic project focused on applying IoT and machine learning to practical agricultural challenges.