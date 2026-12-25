let currentSpeech = null;
let isSpeaking = false;

// =========================================================
// SOILIQ LANGUAGE SYSTEM
// English / Hindi / Marathi / Gujarati
// =========================================================

let currentLanguage =
    localStorage.getItem("soilIQLanguage") || "en";

const translations = {

    en: {
        dashboardTitle: "Smart Agriculture Dashboard",
        dashboardSubtitle:
            "Real-time farm intelligence & AI-powered decision support",

        liveConditions: "Live Farm Conditions",
        sensorMonitoring: "Real-time sensor monitoring",

        farmStatus: "FARM STATUS",
        waitingSensor: "Waiting for sensor data...",

        backendConnected: "🟢 Backend connected",
        backendDisconnected: "🔴 Backend disconnected",

        explainAI: "🤖 Explain with AI",
        analyzing: "⏳ Analyzing...",
        aiAnalysis: "🤖 AI Analysis",
        listen: "🔊 Listen",
        stop: "⏹ Stop",

        soilMoisture: "Soil Moisture",
        temperature: "Temperature",
        humidity: "Humidity",
        soilRaw: "Soil RAW",

        moistureHistory: "💧 Soil Moisture History",
        temperatureHistory: "🌡️ Temperature History",
        humidityHistory: "💨 Humidity History",
        soilRawHistory: "🌱 Soil RAW History",

        historicalMoisture:
            "Historical soil moisture trend",
        historicalTemperature:
            "Historical temperature trend",
        historicalHumidity:
            "Historical humidity trend",
        historicalRaw:
            "Historical raw sensor readings",

        waiting: "Waiting for sensor data...",
        delayIrrigation:
            "Heavy Rain Expected • Delay Irrigation",
        stopIrrigation:
            "Stop Irrigation • Waterlogging Risk",
        drainageRequired:
            "Drainage Required",
        immediateIrrigation:
            "Immediate Irrigation Required",
        lightIrrigation:
            "Light Irrigation Recommended",
        noIrrigation:
            "No Irrigation Required",
        monitoring:
            "Monitoring Soil Conditions",

        pleaseEnterCity:
            "Please enter a city",
        loadingWeather:
            "Loading weather...",
        weatherLoaded:
            "🟢 Live regional weather loaded",
        weatherUnavailable:
            "Unable to load weather",
        weatherServiceError:
            "Unable to connect to weather service",

        loading: "Loading...",
        forecastUnavailable:
            "Forecast unavailable",
        rainExpected:
            "🌧️ Rain Expected",
        noMajorRain:
            "☀️ No Major Rain",

        aiUnavailable:
            "Sorry, AI is currently unavailable.",
        thinking:
            "🤖 Thinking...",
        healthy: "Healthy",
        plantHealthy: "Plant is healthy. Continue regular monitoring.",
        predictionUnavailable: "Prediction unavailable",
        dataUnavailable: "Data unavailable",

        english: "English",
        hindi: "हिन्दी",
        marathi: "मराठी",
        gujarati: "ગુજરાતી"
    },

    hi: {
        dashboardTitle: "स्मार्ट कृषि डैशबोर्ड",
        dashboardSubtitle:
            "रियल-टाइम कृषि जानकारी और AI आधारित निर्णय सहायता",

        liveConditions: "खेत की वर्तमान स्थिति",
        sensorMonitoring: "रियल-टाइम सेंसर मॉनिटरिंग",

        farmStatus: "खेत की स्थिति",
        waitingSensor: "सेंसर डेटा की प्रतीक्षा हो रही है...",

        backendConnected: "🟢 बैकएंड कनेक्टेड",
        backendDisconnected: "🔴 बैकएंड डिस्कनेक्टेड",

        explainAI: "🤖 AI से समझें",
        analyzing: "⏳ विश्लेषण हो रहा है...",
        aiAnalysis: "🤖 AI विश्लेषण",
        listen: "🔊 सुनें",
        stop: "⏹ रोकें",

        soilMoisture: "मिट्टी की नमी",
        temperature: "तापमान",
        humidity: "आर्द्रता",
        soilRaw: "मिट्टी RAW",

        moistureHistory: "💧 मिट्टी की नमी का इतिहास",
        temperatureHistory: "🌡️ तापमान का इतिहास",
        humidityHistory: "💨 आर्द्रता का इतिहास",
        soilRawHistory: "🌱 मिट्टी RAW का इतिहास",

        historicalMoisture:
            "मिट्टी की नमी का ऐतिहासिक रुझान",
        historicalTemperature:
            "तापमान का ऐतिहासिक रुझान",
        historicalHumidity:
            "आर्द्रता का ऐतिहासिक रुझान",
        historicalRaw:
            "ऐतिहासिक कच्चे सेंसर रीडिंग",

        waiting: "सेंसर डेटा की प्रतीक्षा हो रही है...",
        delayIrrigation:
            "भारी बारिश की संभावना • सिंचाई रोकें",
        stopIrrigation:
            "सिंचाई रोकें • जलभराव का खतरा",
        drainageRequired:
            "जल निकासी आवश्यक है",
        immediateIrrigation:
            "तुरंत सिंचाई आवश्यक है",
        lightIrrigation:
            "हल्की सिंचाई की सलाह",
        noIrrigation:
            "सिंचाई की आवश्यकता नहीं",
        monitoring:
            "मिट्टी की स्थिति की निगरानी हो रही है",

        pleaseEnterCity:
            "कृपया शहर का नाम दर्ज करें",
        loadingWeather:
            "मौसम लोड हो रहा है...",
        weatherLoaded:
            "🟢 क्षेत्रीय मौसम की जानकारी उपलब्ध है",
        weatherUnavailable:
            "मौसम की जानकारी लोड नहीं हो सकी",
        weatherServiceError:
            "मौसम सेवा से कनेक्ट नहीं हो सका",

        loading: "लोड हो रहा है...",
        forecastUnavailable:
            "पूर्वानुमान उपलब्ध नहीं है",
        rainExpected:
            "🌧️ बारिश की संभावना",
        noMajorRain:
            "☀️ बड़ी बारिश की संभावना नहीं",

        aiUnavailable:
            "क्षमा करें, AI अभी उपलब्ध नहीं है।",
        thinking:
            "🤖 सोच रहा है...",
        healthy: "स्वस्थ",
        plantHealthy: "पौधा स्वस्थ है। नियमित निगरानी जारी रखें।",
        predictionUnavailable: "पूर्वानुमान उपलब्ध नहीं है",
        dataUnavailable: "डेटा उपलब्ध नहीं है",

        english: "English",
        hindi: "हिन्दी",
        marathi: "मराठी",
        gujarati: "ગુજરાતી"
    },

    mr: {
        dashboardTitle: "स्मार्ट कृषी डॅशबोर्ड",
        dashboardSubtitle:
            "रिअल-टाइम शेती माहिती आणि AI आधारित निर्णय सहाय्य",

        liveConditions: "शेतातील सद्यस्थिती",
        sensorMonitoring: "रिअल-टाइम सेन्सर मॉनिटरिंग",

        farmStatus: "शेताची स्थिती",
        waitingSensor: "सेन्सर डेटाची प्रतीक्षा करत आहे...",

        backendConnected: "🟢 बॅकएंड कनेक्टेड",
        backendDisconnected: "🔴 बॅकएंड डिस्कनेक्टेड",

        explainAI: "🤖 AI द्वारे समजून घ्या",
        analyzing: "⏳ विश्लेषण सुरू आहे...",
        aiAnalysis: "🤖 AI विश्लेषण",
        listen: "🔊 ऐका",
        stop: "⏹ थांबवा",

        soilMoisture: "मातीतील ओलावा",
        temperature: "तापमान",
        humidity: "आर्द्रता",
        soilRaw: "माती RAW",

        moistureHistory: "💧 मातीतील ओलाव्याचा इतिहास",
        temperatureHistory: "🌡️ तापमानाचा इतिहास",
        humidityHistory: "💨 आर्द्रतेचा इतिहास",
        soilRawHistory: "🌱 माती RAW चा इतिहास",

        historicalMoisture:
            "मातीतील ओलाव्याचा ऐतिहासिक कल",
        historicalTemperature:
            "तापमानाचा ऐतिहासिक कल",
        historicalHumidity:
            "आर्द्रतेचा ऐतिहासिक कल",
        historicalRaw:
            "ऐतिहासिक कच्चे सेन्सर रीडिंग",

        waiting: "सेन्सर डेटाची प्रतीक्षा करत आहे...",
        delayIrrigation:
            "मुसळधार पावसाची शक्यता • सिंचन पुढे ढकला",
        stopIrrigation:
            "सिंचन थांबवा • पाणी साचण्याचा धोका",
        drainageRequired:
            "पाण्याचा निचरा आवश्यक आहे",
        immediateIrrigation:
            "तात्काळ सिंचन आवश्यक आहे",
        lightIrrigation:
            "हलके सिंचन करण्याची शिफारस",
        noIrrigation:
            "सिंचनाची आवश्यकता नाही",
        monitoring:
            "मातीच्या स्थितीचे निरीक्षण सुरू आहे",

        pleaseEnterCity:
            "कृपया शहराचे नाव प्रविष्ट करा",
        loadingWeather:
            "हवामान लोड होत आहे...",
        weatherLoaded:
            "🟢 प्रादेशिक हवामान माहिती उपलब्ध आहे",
        weatherUnavailable:
            "हवामान माहिती लोड करता आली नाही",
        weatherServiceError:
            "हवामान सेवेशी कनेक्ट करता आले नाही",

        loading: "लोड होत आहे...",
        forecastUnavailable:
            "हवामान अंदाज उपलब्ध नाही",
        rainExpected:
            "🌧️ पावसाची शक्यता",
        noMajorRain:
            "☀️ मोठ्या पावसाची शक्यता नाही",

        aiUnavailable:
            "क्षमस्व, AI सध्या उपलब्ध नाही.",
        thinking:
            "🤖 विचार करत आहे...",
        healthy: "निरोगी",
        plantHealthy: "पीक निरोगी आहे. नियमित निरीक्षण सुरू ठेवा.",
        predictionUnavailable: "अंदाज उपलब्ध नाही",
        dataUnavailable: "डेटा उपलब्ध नाही",

        english: "English",
        hindi: "हिन्दी",
        marathi: "मराठी",
        gujarati: "ગુજરાતી"
    },

    gu: {
        dashboardTitle: "સ્માર્ટ કૃષિ ડેશબોર્ડ",
        dashboardSubtitle:
            "રિયલ-ટાઇમ ખેતી માહિતી અને AI આધારિત નિર્ણય સહાય",

        liveConditions: "ખેતરની વર્તમાન સ્થિતિ",
        sensorMonitoring: "રિયલ-ટાઇમ સેન્સર મોનિટરિંગ",

        farmStatus: "ખેતરની સ્થિતિ",
        waitingSensor:
            "સેન્સર ડેટાની રાહ જોવાઈ રહી છે...",

        backendConnected: "🟢 બેકએન્ડ કનેક્ટેડ",
        backendDisconnected: "🔴 બેકએન્ડ ડિસ્કનેક્ટેડ",

        explainAI: "🤖 AI દ્વારા સમજો",
        analyzing: "⏳ વિશ્લેષણ થઈ રહ્યું છે...",
        aiAnalysis: "🤖 AI વિશ્લેષણ",
        listen: "🔊 સાંભળો",
        stop: "⏹ રોકો",

        soilMoisture: "જમીનની ભેજ",
        temperature: "તાપમાન",
        humidity: "ભેજ",
        soilRaw: "જમીન RAW",

        moistureHistory: "💧 જમીનની ભેજનો ઇતિહાસ",
        temperatureHistory: "🌡️ તાપમાનનો ઇતિહાસ",
        humidityHistory: "💨 ભેજનો ઇતિહાસ",
        soilRawHistory: "🌱 જમીન RAW નો ઇતિહાસ",

        historicalMoisture:
            "જમીનની ભેજનો ઐતિહાસિક ટ્રેન્ડ",
        historicalTemperature:
            "તાપમાનનો ઐતિહાસિક ટ્રેન્ડ",
        historicalHumidity:
            "ભેજનો ઐતિહાસિક ટ્રેન્ડ",
        historicalRaw:
            "ઐતિહાસિક કાચા સેન્સર રીડિંગ",

        waiting:
            "સેન્સર ડેટાની રાહ જોવાઈ રહી છે...",
        delayIrrigation:
            "ભારે વરસાદની શક્યતા • સિંચાઈ મુલતવી રાખો",
        stopIrrigation:
            "સિંચાઈ બંધ કરો • પાણી ભરાવાનો જોખમ",
        drainageRequired:
            "પાણીના નિકાલની જરૂર છે",
        immediateIrrigation:
            "તાત્કાલિક સિંચાઈ જરૂરી છે",
        lightIrrigation:
            "હળવી સિંચાઈ કરવાની ભલામણ",
        noIrrigation:
            "સિંચાઈની જરૂર નથી",
        monitoring:
            "જમીનની સ્થિતિનું નિરીક્ષણ થઈ રહ્યું છે",

        pleaseEnterCity:
            "કૃપા કરીને શહેરનું નામ દાખલ કરો",
        loadingWeather:
            "હવામાન લોડ થઈ રહ્યું છે...",
        weatherLoaded:
            "🟢 પ્રાદેશિક હવામાન માહિતી ઉપલબ્ધ છે",
        weatherUnavailable:
            "હવામાન માહિતી લોડ થઈ શકી નથી",
        weatherServiceError:
            "હવામાન સેવા સાથે કનેક્ટ થઈ શક્યું નથી",

        loading: "લોડ થઈ રહ્યું છે...",
        forecastUnavailable:
            "આગાહી ઉપલબ્ધ નથી",
        rainExpected:
            "🌧️ વરસાદની શક્યતા",
        noMajorRain:
            "☀️ મોટા વરસાદની શક્યતા નથી",

        aiUnavailable:
            "માફ કરશો, AI હાલમાં ઉપલબ્ધ નથી.",
        thinking:
            "🤖 વિચારી રહ્યું છે...",
        healthy: "તંદુરસ્ત",
        plantHealthy: "પાક તંદુરસ્ત છે. નિયમિત દેખરેખ ચાલુ રાખો.",
        predictionUnavailable: "અનુમાન ઉપલબ્ધ નથી",
        dataUnavailable: "ડેટા ઉપલબ્ધ નથી",

        english: "English",
        hindi: "હિન્દી",
        marathi: "મરાઠી",
        gujarati: "ગુજરાતી"
    }
};

const pageTranslations = {
    en: {
        platform: "Precision Agriculture Platform", navigation: "Navigation", dashboard: "Dashboard", analytics: "Analytics", weather: "Weather", reports: "Reports", leafExpert: "Leaf Disease Expert", liveSensor: "Live Sensor Connected", regionalWeatherImpact: "Regional Weather Impact",
        currentSoilMoisture: "Current soil moisture", rawReading: "Raw sensor reading", currentTemperature: "Current temperature", currentHumidity: "Current humidity", diseasePrediction: "Disease Prediction", confidence: "Confidence", aiRecommendation: "AI Recommendation", cropRecommendation: "AI CROP RECOMMENDATION", moisture: "Moisture", idealRange: "Ideal Range", crop: "Crop", rainProbability: "Rain Probability", expectedRainfall: "Expected Rainfall", regionalWeather: "Regional Weather Intelligence", regionalSubtitle: "Live regional conditions & forecast used for farm decision support", enterCity: "Enter city", check: "Check", region: "Region", condition: "Condition", rainfall: "Expected Rainfall", windSpeed: "Wind Speed", rainForecast: "Rain Forecast", weatherImpact: "Weather Impact on Irrigation", weatherImpactText: "SoilIQ considers regional weather conditions together with soil moisture before generating irrigation guidance.", weatherNote: "These weather and soil parameters are considered by SoilIQ's irrigation decision-support system.", farmHealth: "SoilIQ AI Crop Health Report", overallHealth: "Overall Health Status", cropSummary: "Crop Summary", environmental: "Environmental Analysis", irrigationDecision: "Irrigation Decision", recommendedActions: "Recommended Actions", askAI: "Ask SoilIQ AI", chatGreeting: "👋 Hello! Ask me anything about your farm.", cropHealth: "🌱 Crop Health", shouldIrrigate: "💧 Should I Irrigate?", diseaseRisk: "🦠 Disease Risk", weatherImpactQuestion: "🌦 Weather Impact", bestPractices: "🌾 Best Practices", explainHealth: "📊 Explain Health Score", chatPlaceholder: "Ask about your farm...", farmReports: "Farm Reports", snapshot: "📄 Snapshot", dailyReport: "📊 Daily Report", analyticsTitle: "📊 Historical Farm Analytics", analyticsBadge: "AI-powered data storytelling"
    },
    hi: {
        platform: "सटीक कृषि प्लेटफ़ॉर्म", navigation: "नेविगेशन", dashboard: "डैशबोर्ड", analytics: "विश्लेषण", weather: "मौसम", reports: "रिपोर्ट", leafExpert: "पत्ती रोग विशेषज्ञ", liveSensor: "लाइव सेंसर कनेक्टेड", regionalWeatherImpact: "क्षेत्रीय मौसम का प्रभाव",
        currentSoilMoisture: "वर्तमान मिट्टी की नमी", rawReading: "कच्ची सेंसर रीडिंग", currentTemperature: "वर्तमान तापमान", currentHumidity: "वर्तमान आर्द्रता", diseasePrediction: "रोग पूर्वानुमान", confidence: "विश्वास", aiRecommendation: "AI अनुशंसा", cropRecommendation: "AI फसल अनुशंसा", moisture: "नमी", idealRange: "आदर्श सीमा", crop: "फसल", rainProbability: "बारिश की संभावना", expectedRainfall: "अपेक्षित वर्षा", regionalWeather: "क्षेत्रीय मौसम जानकारी", regionalSubtitle: "कृषि निर्णय सहायता के लिए लाइव क्षेत्रीय स्थिति और पूर्वानुमान", enterCity: "शहर दर्ज करें", check: "जाँचें", region: "क्षेत्र", condition: "स्थिति", rainfall: "अपेक्षित वर्षा", windSpeed: "हवा की गति", rainForecast: "बारिश का पूर्वानुमान", weatherImpact: "सिंचाई पर मौसम का प्रभाव", weatherImpactText: "सिंचाई मार्गदर्शन बनाने से पहले SoilIQ क्षेत्रीय मौसम और मिट्टी की नमी पर विचार करता है।", weatherNote: "इन मौसम और मिट्टी के मापदंडों को SoilIQ की सिंचाई निर्णय प्रणाली में शामिल किया जाता है।", farmHealth: "SoilIQ AI फसल स्वास्थ्य रिपोर्ट", overallHealth: "समग्र स्वास्थ्य स्थिति", cropSummary: "फसल सारांश", environmental: "पर्यावरण विश्लेषण", irrigationDecision: "सिंचाई निर्णय", recommendedActions: "अनुशंसित कार्य", askAI: "SoilIQ AI से पूछें", chatGreeting: "👋 नमस्ते! अपने खेत के बारे में कुछ भी पूछें।", cropHealth: "🌱 फसल स्वास्थ्य", shouldIrrigate: "💧 क्या सिंचाई करें?", diseaseRisk: "🦠 रोग का जोखिम", weatherImpactQuestion: "🌦 मौसम का प्रभाव", bestPractices: "🌾 सर्वोत्तम कृषि उपाय", explainHealth: "📊 स्वास्थ्य स्कोर समझाएँ", chatPlaceholder: "अपने खेत के बारे में पूछें...", farmReports: "कृषि रिपोर्ट", snapshot: "📄 सारांश", dailyReport: "📊 दैनिक रिपोर्ट", analyticsTitle: "📊 ऐतिहासिक कृषि विश्लेषण", analyticsBadge: "AI आधारित डेटा विश्लेषण"
    },
    mr: {
        platform: "अचूक शेती प्लॅटफॉर्म", navigation: "नेव्हिगेशन", dashboard: "डॅशबोर्ड", analytics: "विश्लेषण", weather: "हवामान", reports: "अहवाल", leafExpert: "पान रोग तज्ज्ञ", liveSensor: "लाइव्ह सेन्सर कनेक्टेड", regionalWeatherImpact: "प्रादेशिक हवामानाचा परिणाम",
        currentSoilMoisture: "सध्याचा मातीतील ओलावा", rawReading: "कच्चे सेन्सर रीडिंग", currentTemperature: "सध्याचे तापमान", currentHumidity: "सध्याची आर्द्रता", diseasePrediction: "रोगाचा अंदाज", confidence: "विश्वास", aiRecommendation: "AI शिफारस", cropRecommendation: "AI पीक शिफारस", moisture: "ओलावा", idealRange: "आदर्श श्रेणी", crop: "पीक", rainProbability: "पावसाची शक्यता", expectedRainfall: "अपेक्षित पाऊस", regionalWeather: "प्रादेशिक हवामान माहिती", regionalSubtitle: "शेती निर्णय सहाय्यासाठी लाइव्ह प्रादेशिक स्थिती आणि अंदाज", enterCity: "शहराचे नाव", check: "तपासा", region: "प्रदेश", condition: "स्थिती", rainfall: "अपेक्षित पाऊस", windSpeed: "वाऱ्याचा वेग", rainForecast: "पावसाचा अंदाज", weatherImpact: "सिंचनावर हवामानाचा परिणाम", weatherImpactText: "सिंचन मार्गदर्शन तयार करण्यापूर्वी SoilIQ प्रादेशिक हवामान आणि मातीतील ओलावा विचारात घेते.", weatherNote: "या हवामान आणि मातीच्या मापदंडांचा SoilIQ च्या सिंचन निर्णय प्रणालीमध्ये विचार केला जातो.", farmHealth: "SoilIQ AI पीक आरोग्य अहवाल", overallHealth: "एकूण आरोग्य स्थिती", cropSummary: "पीक सारांश", environmental: "पर्यावरणीय विश्लेषण", irrigationDecision: "सिंचन निर्णय", recommendedActions: "शिफारस केलेल्या कृती", askAI: "SoilIQ AI ला विचारा", chatGreeting: "👋 नमस्कार! आपल्या शेताबद्दल काहीही विचारा.", cropHealth: "🌱 पीक आरोग्य", shouldIrrigate: "💧 सिंचन करावे का?", diseaseRisk: "🦠 रोगाचा धोका", weatherImpactQuestion: "🌦 हवामानाचा परिणाम", bestPractices: "🌾 उत्तम शेती पद्धती", explainHealth: "📊 आरोग्य स्कोअर समजावून सांगा", chatPlaceholder: "आपल्या शेताबद्दल विचारा...", farmReports: "शेती अहवाल", snapshot: "📄 सारांश", dailyReport: "📊 दैनिक अहवाल", analyticsTitle: "📊 ऐतिहासिक शेती विश्लेषण", analyticsBadge: "AI आधारित डेटा विश्लेषण"
    },
    gu: {
        platform: "ચોકસાઈ કૃષિ પ્લેટફોર્મ", navigation: "નેવિગેશન", dashboard: "ડેશબોર્ડ", analytics: "વિશ્લેષણ", weather: "હવામાન", reports: "અહેવાલો", leafExpert: "પાંદડા રોગ નિષ્ણાત", liveSensor: "લાઇવ સેન્સર કનેક્ટેડ", regionalWeatherImpact: "પ્રાદેશિક હવામાનની અસર",
        currentSoilMoisture: "વર્તમાન જમીનની ભેજ", rawReading: "કાચું સેન્સર રીડિંગ", currentTemperature: "વર્તમાન તાપમાન", currentHumidity: "વર્તમાન ભેજ", diseasePrediction: "રોગનું અનુમાન", confidence: "વિશ્વાસ", aiRecommendation: "AI ભલામણ", cropRecommendation: "AI પાક ભલામણ", moisture: "ભેજ", idealRange: "આદર્શ મર્યાદા", crop: "પાક", rainProbability: "વરસાદની શક્યતા", expectedRainfall: "અપેક્ષિત વરસાદ", regionalWeather: "પ્રાદેશિક હવામાન માહિતી", regionalSubtitle: "ખેતીના નિર્ણય માટે લાઇવ પ્રાદેશિક સ્થિતિ અને આગાહી", enterCity: "શહેર દાખલ કરો", check: "તપાસો", region: "વિસ્તાર", condition: "સ્થિતિ", rainfall: "અપેક્ષિત વરસાદ", windSpeed: "પવનની ઝડપ", rainForecast: "વરસાદની આગાહી", weatherImpact: "સિંચાઈ પર હવામાનની અસર", weatherImpactText: "સિંચાઈ માર્ગદર્શન બનાવતા પહેલાં SoilIQ પ્રાદેશિક હવામાન અને જમીનની ભેજને ધ્યાનમાં લે છે.", weatherNote: "આ હવામાન અને જમીનના પરિમાણોને SoilIQની સિંચાઈ નિર્ણય પ્રણાલીમાં ધ્યાનમાં લેવામાં આવે છે.", farmHealth: "SoilIQ AI પાક આરોગ્ય અહેવાલ", overallHealth: "એકંદર આરોગ્ય સ્થિતિ", cropSummary: "પાક સારાંશ", environmental: "પર્યાવરણીય વિશ્લેષણ", irrigationDecision: "સિંચાઈ નિર્ણય", recommendedActions: "ભલામણ કરેલી ક્રિયાઓ", askAI: "SoilIQ AIને પૂછો", chatGreeting: "👋 નમસ્તે! તમારા ખેતર વિશે કંઈપણ પૂછો.", cropHealth: "🌱 પાક આરોગ્ય", shouldIrrigate: "💧 સિંચાઈ કરવી જોઈએ?", diseaseRisk: "🦠 રોગનું જોખમ", weatherImpactQuestion: "🌦 હવામાનની અસર", bestPractices: "🌾 શ્રેષ્ઠ ખેતી પદ્ધતિઓ", explainHealth: "📊 આરોગ્ય સ્કોર સમજાવો", chatPlaceholder: "તમારા ખેતર વિશે પૂછો...", farmReports: "ખેતી અહેવાલો", snapshot: "📄 સારાંશ", dailyReport: "📊 દૈનિક અહેવાલ", analyticsTitle: "📊 ઐતિહાસિક ખેતી વિશ્લેષણ", analyticsBadge: "AI આધારિત ડેટા વિશ્લેષણ"
    }
};

// =========================================================
// LANGUAGE CONFIGURATION
// =========================================================

const languageConfig = {

    en: {
        speech: "en-US",
        recognition: "en-IN"
    },

    hi: {
        speech: "hi-IN",
        recognition: "hi-IN"
    },

    mr: {
        speech: "mr-IN",
        recognition: "mr-IN"
    },

    gu: {
        speech: "gu-IN",
        recognition: "gu-IN"
    }

};

function getLanguageConfig() {

    return languageConfig[currentLanguage]
        || languageConfig.en;

}

// Get translated text
function t(key) {
    return translations[currentLanguage]?.[key]
        || translations.en[key]
        || key;
}

// =========================================================
// CREATE LANGUAGE SELECTOR
// =========================================================

function createLanguageSelector() {

    const headerRight =
        document.querySelector(".header-right");

    if (!headerRight) return;

    let select =
        document.getElementById("languageSelect");

    if (!select) {
        const wrapper =
            document.createElement("div");

        wrapper.className = "language-selector";

        wrapper.innerHTML = `
        <span class="language-icon">🌐</span>

        <select id="languageSelect">
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
            <option value="mr">मराठी</option>
            <option value="gu">ગુજરાતી</option>
        </select>
    `;

        headerRight.insertBefore(
            wrapper,
            headerRight.firstChild
        );

        select = wrapper.querySelector("#languageSelect");
    }

    select.value = currentLanguage;

    select.addEventListener(
        "change",
        function () {

            currentLanguage = this.value;

            localStorage.setItem(
                "soilIQLanguage",
                currentLanguage
            );

            applyLanguage();

        }
    );
}

// =========================================================
// LANGUAGE SELECTOR STYLE
// =========================================================

const languageStyle =
    document.createElement("style");

languageStyle.textContent = `

.language-selector {
    display: flex;
    align-items: center;
    gap: 6px;

    background: #ffffff;

    border: 1px solid #e2e8f0;

    border-radius: 20px;

    padding: 7px 11px;

    margin-right: 10px;

    transition: all 0.25s ease;
}

.language-selector:hover {
    border-color: #2e7d32;

    box-shadow:
        0 5px 15px
        rgba(46, 125, 50, 0.12);

    transform: translateY(-1px);
}

.language-icon {
    font-size: 16px;
}

#languageSelect {

    border: none;

    outline: none;

    background: transparent;

    font-family: inherit;

    font-size: 12px;

    font-weight: 600;

    color: #334155;

    cursor: pointer;

}

#languageSelect option {
    font-size: 13px;
}

`;

document.head.appendChild(languageStyle);

// =========================================================
// TRANSLATE DASHBOARD
// =========================================================

function applyLanguage() {

    const page =
        pageTranslations[currentLanguage] || pageTranslations.en;

    const setText = (selector, key) => {
        document.querySelectorAll(selector).forEach(element => {
            element.textContent = page[key];
        });
    };

    document.documentElement.lang = currentLanguage;

    setText(".logo-subtext", "platform");
    setText(".nav-title", "navigation");
    setText("#sidebarConnectionText", "liveSensor");
    setText("#connectionStatus", "liveSensor");

    const navLabels = ["dashboard", "analytics", "weather", "reports", "leafExpert"];
    document.querySelectorAll(".nav a").forEach((link, index) => {
        if (navLabels[index] && link.lastChild) {
            link.lastChild.textContent = `\n                    ${page[navLabels[index]]}\n\n                `;
        }
    });

    setText(".content > .section-title h2", "liveConditions");
    setText(".content > .section-title span", "sensorMonitoring");
    setText("#irrigationBanner .small-label", "farmStatus");

    const metricTitles = ["soilMoisture", "soilRaw", "temperature", "humidity", "diseasePrediction", "aiRecommendation"];
    document.querySelectorAll(".metric-title").forEach((element, index) => {
        if (metricTitles[index]) element.textContent = pageTranslations[currentLanguage]?.[metricTitles[index]] || t(metricTitles[index]);
    });

    const metricSubtitles = ["currentSoilMoisture", "rawReading", "currentTemperature", "currentHumidity"];
    document.querySelectorAll(".metric-sub").forEach((element, index) => {
        if (metricSubtitles[index]) element.textContent = page[metricSubtitles[index]];
    });

    setText(".small-label", "cropRecommendation");

    const decisionLabels = ["moisture", "idealRange", "temperature", "crop", "rainProbability", "expectedRainfall", "humidity"];
    document.querySelectorAll(".decision-item span").forEach((element, index) => {
        if (decisionLabels[index]) {
            const icon = element.textContent.trim().slice(0, 2);
            element.textContent = `${icon} ${page[decisionLabels[index]]}`;
        }
    });

    setText("#weather h2", "regionalWeather");
    setText(".weather-subtitle", "regionalSubtitle");
    setText("#weatherSearchButton", "check");
    const cityInput = document.getElementById("weatherCity");
    if (cityInput) cityInput.placeholder = page.enterCity;

    const weatherLabels = ["region", "temperature", "humidity", "condition", "rainfall", "windSpeed", "rainForecast"];
    document.querySelectorAll(".weather-cards .weather-item h3").forEach((element, index) => {
        if (weatherLabels[index]) element.textContent = page[weatherLabels[index]];
    });

    setText(".weather-decision-header h3", "weatherImpact");
    setText(".weather-decision-header p", "weatherImpactText");
    setText(".weather-decision-note > span:last-child", "weatherNote");

    const weatherDecisionLabels = ["moisture", "rainProbability", "expectedRainfall", "idealRange"];
    document.querySelectorAll(".weather-decision-grid span").forEach((element, index) => {
        if (weatherDecisionLabels[index]) {
            const icon = element.textContent.trim().slice(0, 2);
            element.textContent = `${icon} ${page[weatherDecisionLabels[index]]}`;
        }
    });

    const reportLabels = ["farmHealth", "overallHealth", "cropSummary", "environmental", "regionalWeatherImpact", "irrigationDecision", "recommendedActions"];
    const reportElements = document.querySelectorAll(".ai-report-card .ai-heading h2, .ai-report-card .report-heading");
    reportElements.forEach((element, index) => {
        if (reportLabels[index]) element.textContent = page[reportLabels[index]];
    });
    setText(".ai-report-card .report-title", "farmHealth");

    setText(".ai-chat-card .ai-heading h2", "askAI");
    setText(".bot-message", "chatGreeting");
    const quickQuestions = ["cropHealth", "shouldIrrigate", "diseaseRisk", "weatherImpactQuestion", "bestPractices", "explainHealth"];
    document.querySelectorAll(".quick-questions button").forEach((element, index) => {
        if (quickQuestions[index]) element.textContent = page[quickQuestions[index]];
    });
    const chatInput = document.getElementById("chatInput");
    if (chatInput) chatInput.placeholder = page.chatPlaceholder;

    setText("#reports .section-title h2", "farmReports");
    setText("#reports .snapshot-btn", "snapshot");
    setText("#reports .daily-btn", "dailyReport");
    setText("#analytics .section-title h2", "analyticsTitle");
    setText("#analytics .section-title span", "analyticsBadge");

    const banner = document.getElementById("bannerMessage");
    if (banner) {
        const bannerText = banner.textContent;
        const bannerKeys = [
            ["Heavy Rain Expected", "delayIrrigation"],
            ["Stop Irrigation", "stopIrrigation"],
            ["Drainage Required", "drainageRequired"],
            ["Immediate Irrigation", "immediateIrrigation"],
            ["Light Irrigation", "lightIrrigation"],
            ["No Irrigation", "noIrrigation"],
            ["Monitoring Soil", "monitoring"],
            ["Waiting for sensor", "waitingSensor"]
        ];
        const match = bannerKeys.find(([text]) => bannerText.includes(text));
        if (match) banner.textContent = t(match[1]);
    }

    const liveWeatherStatus = document.getElementById("weatherStatus");
    if (liveWeatherStatus) {
        const statusText = liveWeatherStatus.textContent;
        if (statusText.includes("Live regional") || statusText.includes("क्षेत्रीय") || statusText.includes("प्रादेशिक") || statusText.includes("પ્રાદેશિક")) {
            liveWeatherStatus.textContent = t("weatherLoaded");
        } else if (statusText.includes("Unable") || statusText.includes("लोड") || statusText.includes("कनेक्ट") || statusText.includes("कनेक્ટ")) {
            liveWeatherStatus.textContent = t("weatherServiceError");
        }
    }

    const forecast = document.getElementById("rainForecast");
    if (forecast) {
        const forecastText = forecast.textContent;
        if (forecastText.includes("Rain Expected") || forecastText.includes("बारिश") || forecastText.includes("पावस") || forecastText.includes("વરસાદ")) {
            forecast.textContent = `${t("rainExpected")} — ${forecastText.match(/[0-9]+%/)?.[0] || "--"}`;
        } else if (forecastText.includes("No Major Rain") || forecastText.includes("बड़ी") || forecastText.includes("मोठ्या") || forecastText.includes("મોટા")) {
            forecast.textContent = `${t("noMajorRain")} — ${forecastText.match(/[0-9]+%/)?.[0] || "--"}`;
        }
    }

    const diseaseStatus = document.getElementById("diseasePrediction");
    if (diseaseStatus && diseaseStatus.textContent.trim() === "Healthy") {
        diseaseStatus.textContent = t("healthy");
    }

    const diseaseRecommendation = document.getElementById("diseaseRecommendation");
    if (diseaseRecommendation && diseaseRecommendation.textContent.includes("Plant is healthy")) {
        diseaseRecommendation.textContent = t("plantHealthy");
    }

    // -----------------------------------------
    // PAGE TITLE
    // -----------------------------------------

    const title =
        document.querySelector(
            ".header-title h1"
        );

    if (title) {
        title.textContent =
            t("dashboardTitle");
    }


    // -----------------------------------------
    // PAGE SUBTITLE
    // -----------------------------------------

    const subtitle =
        document.querySelector(
            ".header-title p"
        );

    if (subtitle) {
        subtitle.textContent =
            t("dashboardSubtitle");
    }


    // -----------------------------------------
    // SECTION TITLES
    // -----------------------------------------

    const sectionTitles =
        document.querySelectorAll(
            ".section-title h2"
        );

    sectionTitles.forEach(element => {

        if (
            element.textContent.includes(
                "Live Farm Conditions"
            )
        ) {
            element.textContent =
                t("liveConditions");
        }

    });


    // -----------------------------------------
    // FARM STATUS
    // -----------------------------------------

    const farmStatus =
        document.querySelector(
            "#irrigationBanner div div"
        );

    if (farmStatus) {
        farmStatus.textContent =
            t("farmStatus");
    }


    // -----------------------------------------
    // CHART TITLES
    // -----------------------------------------

    const chartTitles = {

        "moistureChart":
            t("moistureHistory"),

        "temperatureChart":
            t("temperatureHistory"),

        "humidityChart":
            t("humidityHistory"),

        "soilRawChart":
            t("soilRawHistory")
    };


    Object.entries(chartTitles).forEach(
        ([chartId, title]) => {

            const canvas =
                document.getElementById(chartId);

            if (!canvas) return;

            const card =
                canvas.closest(".chart-card");

            if (!card) return;

            const heading =
                card.querySelector(
                    ".chart-card-header h2"
                );

            if (heading) {
                heading.textContent = title;
            }
        }
    );


    // -----------------------------------------
    // CHART SUBTITLES
    // -----------------------------------------

    const subtitles =
        document.querySelectorAll(
            ".chart-subtitle"
        );

    subtitles.forEach((element, index) => {

        const subtitleKeys = [
            "historicalMoisture",
            "historicalTemperature",
            "historicalHumidity",
            "historicalRaw"
        ];

        if (subtitleKeys[index]) {

            element.textContent =
                t(subtitleKeys[index]);

        }

    });


    // -----------------------------------------
    // AI BUTTONS
    // -----------------------------------------

    document
        .querySelectorAll(".chart-ai-btn")
        .forEach(button => {

            if (!button.disabled) {
                button.innerHTML =
                    t("explainAI");
            }

        });


    // -----------------------------------------
    // UPDATE CHART LABELS
    // -----------------------------------------

    if (typeof moistureChart !== "undefined") {

        moistureChart.data.datasets[0].label =
            `${t("soilMoisture")} (%)`;

        moistureChart.update("none");

    }


    if (typeof temperatureChart !== "undefined") {

        temperatureChart.data.datasets[0].label =
            `${t("temperature")} (°C)`;

        temperatureChart.update("none");

    }


    if (typeof humidityChart !== "undefined") {

        humidityChart.data.datasets[0].label =
            `${t("humidity")} (%)`;

        humidityChart.update("none");

    }


    if (typeof soilRawChart !== "undefined") {

        soilRawChart.data.datasets[0].label =
            t("soilRaw");

        soilRawChart.update("none");

    }


    // -----------------------------------------
    // CONNECTION STATUS
    // -----------------------------------------

    if (
        connectionStatus &&
        connectionStatus.textContent.includes(
            "Backend connected"
        )
    ) {

        connectionStatus.textContent =
            t("backendConnected");

    }

}

    const socket = io();


    const moistureElement =
      document.getElementById("moisture");

    const soilRawElement =
      document.getElementById("soilRaw");

    const temperatureElement =
      document.getElementById("temperature");

    const humidityElement =
      document.getElementById("humidity");


    const diseasePredictionElement =
  document.getElementById("diseasePrediction");

const diseaseConfidenceElement =
  document.getElementById("diseaseConfidence");

const diseaseRecommendationElement =
  document.getElementById("diseaseRecommendation");

    const predictionElement =
      document.getElementById("prediction");

    const decisionCrop =
document.getElementById("decisionCrop");

const decisionMoisture =
document.getElementById("decisionMoisture");

const decisionRange =
document.getElementById("decisionRange");

const decisionRainProbability =
document.getElementById("decisionRainProbability");

const decisionRainfall =
document.getElementById("decisionRainfall");

const decisionTemperature =
document.getElementById("decisionTemperature");

const decisionHumidity =
document.getElementById("decisionHumidity");

    const connectionStatus =
      document.getElementById("connectionStatus");

    const irrigationBanner =
  document.getElementById("irrigationBanner");

const bannerMessage =
  document.getElementById("bannerMessage");

    const weatherCityElement =
  document.getElementById("weatherCity");

const weatherStatusElement =
  document.getElementById("weatherStatus");

const weatherRegionElement =
  document.getElementById("weatherRegion");

const weatherTemperatureElement =
  document.getElementById("weatherTemperature");

const weatherHumidityElement =
  document.getElementById("weatherHumidity");

const weatherConditionElement =
  document.getElementById("weatherCondition");

const weatherRainfallElement =
  document.getElementById("weatherRainfall");

const weatherWindElement =
  document.getElementById("weatherWind");

const rainForecastElement =
  document.getElementById("rainForecast");

const aiReportElement =
    document.getElementById("aiReport");


    const moistureChart = new Chart(
  document.getElementById("moistureChart"),
  {
    type: "line",
    data: {
      labels: [],
      datasets: [
        {
          label: "Moisture (%)",
          data: [],
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      animation: false,
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    }
  }
);

async function runChartAI(chart, chartType, explanationBox, button) {

    const labels = chart.data.labels || [];
    const values = chart.data.datasets[0].data || [];

    const chartData = labels.map((time, index) => ({
        time: time,
        value: values[index]
    }));

    console.log("🤖 AI Chart Request:", {
        chartType,
        chartData
    });

    explanationBox.innerHTML = `
    <div class="chart-ai-loading">
        🤖 ${t("analyzing")}
    </div>
`;

    button.disabled = true;
    button.innerHTML = t("analyzing");

    try {

        const response = await fetch("/api/chart-explanation", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
    chartType: chartType,
    chartData: chartData,
    language: currentLanguage
})
        });

        console.log(
            "AI Response Status:",
            response.status
        );

        const result = await response.json();

        console.log(
            "AI Response:",
            result
        );

        if (!response.ok) {
            throw new Error(
                result.error || "AI request failed"
            );
        }

        if (!result.answer) {
            throw new Error(
                "AI did not return an answer."
            );
        }

        const formattedAnswer = result.answer
            .replace(/\r\n/g, "\n")
            .replace(/\r/g, "\n")
            .replace(/\n/g, "<br>")
            .replace(/•\s*/g, "<br>• ");

        explanationBox.innerHTML = `
            <div class="chart-ai-result">

                <div class="chart-ai-result-title">
    ${t("aiAnalysis")}
</div>

                <div class="chart-ai-text">
                    ${formattedAnswer}
                </div>

                <br>

                <button
    type="button"
    class="listen-btn"
>
    ${t("listen")}
</button>

            </div>
        `;

        const listenButton =
            explanationBox.querySelector(".listen-btn");

        if (listenButton) {

            listenButton.addEventListener(
                "click",
                function(event) {

                    event.preventDefault();
                    event.stopPropagation();

                    speakChatResponse(
                        result.answer,
                        listenButton
                    );

                }
            );

        }

    }
    catch (error) {

        console.error(
            `❌ ${chartType} AI Error:`,
            error
        );

        explanationBox.innerHTML = `
            <div class="chart-ai-error">

                ❌ Unable to analyze the chart.

                <br><br>

                <small>
                    ${error.message}
                </small>

            </div>
        `;

    }
    finally {

        button.disabled = false;
        button.innerHTML = t("explainAI");

    }
}

const moistureExplainButton =
    document.createElement("button");

moistureExplainButton.type = "button";

moistureExplainButton.innerHTML =
    t("explainAI");

moistureExplainButton.className =
    "chart-ai-btn";

moistureExplainButton.addEventListener(
    "click",
    function(event) {

        event.preventDefault();
        event.stopPropagation();

        const explanationBox =
            document.getElementById(
                "moistureChartExplanation"
            );

        runChartAI(
            moistureChart,
            "Soil Moisture",
            explanationBox,
            moistureExplainButton
        );

    }
);

document
    .getElementById("moistureChartExplanation")
    .parentElement
    .appendChild(
        moistureExplainButton
    );

const temperatureChart = new Chart(
  document.getElementById("temperatureChart"),
  {
    type: "line",
    data: {
      labels: [],
      datasets: [
        {
          label: "Temperature (°C)",
          data: [],
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      animation: false,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  }
);

const temperatureExplainButton =
    document.createElement("button");

temperatureExplainButton.type = "button";

temperatureExplainButton.innerHTML =
    t("explainAI");

temperatureExplainButton.className =
    "chart-ai-btn";

temperatureExplainButton.addEventListener(
    "click",
    function(event) {

        event.preventDefault();
        event.stopPropagation();

        const explanationBox =
            document.getElementById(
                "temperatureChartExplanation"
            );

        runChartAI(
            temperatureChart,
            "Temperature",
            explanationBox,
            temperatureExplainButton
        );

    }
);

document
    .getElementById("temperatureChartExplanation")
    .parentElement
    .appendChild(
        temperatureExplainButton
    );

const humidityChart = new Chart(
  document.getElementById("humidityChart"),
  {
    type: "line",
    data: {
      labels: [],
      datasets: [
        {
          label: "Humidity (%)",
          data: [],
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      animation: false,
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    }
  }
);

const humidityExplainButton =
    document.createElement("button");

humidityExplainButton.type = "button";

humidityExplainButton.innerHTML =
    t("explainAI");

humidityExplainButton.className =
    "chart-ai-btn";

humidityExplainButton.addEventListener(
    "click",
    function(event) {

        event.preventDefault();
        event.stopPropagation();

        const explanationBox =
            document.getElementById(
                "humidityChartExplanation"
            );

        runChartAI(
            humidityChart,
            "Humidity",
            explanationBox,
            humidityExplainButton
        );

    }
);

document
    .getElementById("humidityChartExplanation")
    .parentElement
    .appendChild(
        humidityExplainButton
    );

const soilRawChart = new Chart(
  document.getElementById("soilRawChart"),
  {
    type: "line",
    data: {
      labels: [],
      datasets: [
        {
          label: "Soil RAW",
          data: [],
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      animation: false,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  }
);

const soilRawExplainButton =
    document.createElement("button");

soilRawExplainButton.type = "button";

soilRawExplainButton.innerHTML =
    t("explainAI");

soilRawExplainButton.className =
    "chart-ai-btn";

soilRawExplainButton.addEventListener(
    "click",
    function(event) {

        event.preventDefault();
        event.stopPropagation();

        const explanationBox =
            document.getElementById(
                "soilRawChartExplanation"
            );

        runChartAI(
            soilRawChart,
            "Soil RAW",
            explanationBox,
            soilRawExplainButton
        );

    }
);

document
    .getElementById("soilRawChartExplanation")
    .parentElement
    .appendChild(
        soilRawExplainButton
    );

async function loadWeather()
{
  try
  {
    const city =
      weatherCityElement.value.trim();

    if (!city)
    {
      weatherStatusElement.textContent =
        "Please enter a city";

      return;
    }

    await fetch("/api/active-city", {
  method: "POST",

  headers: {
    "Content-Type": "application/json"
  },

  body: JSON.stringify({
    city: city
  })
});


    weatherStatusElement.textContent =
      `Loading weather for ${city}...`;


    const response =
      await fetch(
        `/api/weather?city=${encodeURIComponent(city)}`
      );


    const data =
      await response.json();


    if (!response.ok || !data.success)
    {
            weatherStatusElement.textContent =
                data.error || t("weatherUnavailable");

      return;
    }


    const weather = data.weather;


    weatherRegionElement.textContent =
      `${weather.city}, ${weather.country}`;

    weatherTemperatureElement.textContent =
      `${weather.temperature} °C`;

    weatherHumidityElement.textContent =
      `${weather.humidity} %`;

    weatherConditionElement.textContent =
      weather.description || weather.weather;

        weatherRainfallElement.textContent =
  weather.rainfall_1h !== null &&
  weather.rainfall_1h !== undefined
    ? `${weather.rainfall_1h} mm`
        : t("dataUnavailable");

    weatherWindElement.textContent =
      `${weather.wind_speed} m/s`;


        weatherStatusElement.textContent =
            t("weatherLoaded");

    await loadRainForecast();


    console.log(
      "🌦️ Weather applied:",
      weather
    );
  }
  catch (error)
  {
    console.error(
      "Weather loading error:",
      error
    );

        weatherStatusElement.textContent =
            t("weatherServiceError");
  }
}

async function loadRainForecast()
{
  try
  {
    const city =
      weatherCityElement.value.trim();

    if (!city)
    {
      rainForecastElement.textContent = "--";
      return;
    }

        rainForecastElement.textContent =
            t("loading");

    const response =
      await fetch(
        `/api/weather-forecast?city=${encodeURIComponent(city)}`
      );

    const data =
      await response.json();

    if (!response.ok || !data.success)
    {
            rainForecastElement.textContent =
                t("forecastUnavailable");

      return;
    }

    if (data.rain_expected)
    {
            rainForecastElement.textContent =
                `${t("rainExpected")} — ${data.maximum_rain_probability}%`;
    }
    else
    {
            rainForecastElement.textContent =
                `${t("noMajorRain")} — ${data.maximum_rain_probability}%`;
    }

    weatherRainfallElement.textContent =
  `${data.total_expected_rainfall} mm`;

    console.log(
      "🌧️ Rain forecast applied:",
      data
    );
  }
  catch (error)
  {
    console.error(
      "Rain forecast loading error:",
      error
    );

        rainForecastElement.textContent =
            t("forecastUnavailable");
  }
}

function updateIrrigationBanner(data)
{
    if (
        !data ||
        !data.recommendations ||
        data.recommendations.length === 0
    )
    {
        irrigationBanner.className =
            "irrigation-banner banner-info";

        document.getElementById("bannerIcon").textContent = "🌱";

        bannerMessage.textContent =
            t("waitingSensor");

        return;
    }

    const recommendation =
        data.recommendations[0];

    const msg =
        recommendation.message.toLowerCase();

    // ======================================
    // DELAY IRRIGATION
    // ======================================

    if (
        msg.includes("delay irrigation")
    )
    {
        irrigationBanner.className =
            "irrigation-banner banner-info";

        document.getElementById("bannerIcon").textContent = "🌧";

        bannerMessage.textContent =
            t("delayIrrigation");

        return;
    }

    // ======================================
    // STOP IRRIGATION
    // ======================================

    if (
        msg.includes("stop irrigation")
    )
    {
        irrigationBanner.className =
            "irrigation-banner banner-danger";

        document.getElementById("bannerIcon").textContent = "🚫";

        bannerMessage.textContent =
            t("stopIrrigation");

        return;
    }

    // ======================================
    // DRAINAGE
    // ======================================

    if (
        msg.includes("ensure proper drainage") ||
        msg.includes("improve field drainage")
    )
    {
        irrigationBanner.className =
            "irrigation-banner banner-danger";

        document.getElementById("bannerIcon").textContent = "💦";

        bannerMessage.textContent =
            t("drainageRequired");

        return;
    }

    // ======================================
    // IMMEDIATE IRRIGATION
    // ======================================

    if (
        msg.includes("immediate irrigation")
    )
    {
        irrigationBanner.className =
            "irrigation-banner banner-danger";

        document.getElementById("bannerIcon").textContent = "💧";

        bannerMessage.textContent =
            t("immediateIrrigation");

        return;
    }

    // ======================================
    // LIGHT IRRIGATION
    // ======================================

    if (
        msg.includes("light irrigation")
    )
    {
        irrigationBanner.className =
            "irrigation-banner banner-warning";

        document.getElementById("bannerIcon").textContent = "💧";

        bannerMessage.textContent =
            t("lightIrrigation");

        return;
    }

    // ======================================
    // NO IRRIGATION
    // ======================================

    if (
        msg.includes("no irrigation")
    )
    {
        irrigationBanner.className =
            "irrigation-banner banner-success";

        document.getElementById("bannerIcon").textContent = "✅";

        bannerMessage.textContent =
            t("noIrrigation");

        return;
    }

    // ======================================
    // DEFAULT
    // ======================================

    irrigationBanner.className =
        "irrigation-banner banner-info";

    document.getElementById("bannerIcon").textContent = "🌱";

    bannerMessage.textContent =
        t("monitoring");
}
    


    function updateCards(data)
    {
      moistureElement.textContent =
        data.moisture !== null &&
        data.moisture !== undefined
          ? `${data.moisture} %`
          : "--";


      soilRawElement.textContent =
        data.soil_raw !== null &&
        data.soil_raw !== undefined
          ? data.soil_raw
          : "--";


      temperatureElement.textContent =
        data.temperature !== null &&
        data.temperature !== undefined
          ? `${data.temperature} °C`
          : "--";


      humidityElement.textContent =
        data.humidity !== null &&
        data.humidity !== undefined
          ? `${data.humidity} %`
          : "--";


      predictionElement.textContent =
        data.prediction ||
                t("predictionUnavailable");

            const localizedDisease =
                data.diseasePrediction === "Healthy"
                    ? t("healthy")
                    : data.diseasePrediction;

      diseasePredictionElement.textContent =
        localizedDisease || "--";


diseaseConfidenceElement.textContent =
    data.diseaseConfidence
        ? `${data.diseaseConfidence}%`
        : "--";

diseaseRecommendationElement.textContent =
    data.diseaseRecommendation === "Plant is healthy. Continue regular monitoring."
        ? t("plantHealthy")
        : data.diseaseRecommendation || "--";

// document.getElementById("copilotReport").textContent =
//     data.aiReport || "Waiting for AI analysis...";

      // ======================================
// AI DECISION REPORT
// ======================================

const cropName =
data.prediction || "--";

decisionCrop.textContent =
cropName.charAt(0).toUpperCase() +
cropName.slice(1);

decisionMoisture.textContent =
`${data.moisture}%`;

decisionTemperature.textContent =
`${data.temperature} °C`;

decisionHumidity.textContent =
`${data.humidity}%`;

// Ideal Range
decisionRange.textContent =
data.ideal_range
    ? `${data.ideal_range.min}% - ${data.ideal_range.max}%`
    : "--";

// Rain Probability
decisionRainProbability.textContent =
`${data.rain_probability ?? "--"}%`;

// ======================================
// WEATHER → IRRIGATION DECISION PANEL
// ======================================

// Existing AI Decision Report
decisionRainProbability.textContent =
    `${data.rain_probability ?? "--"}%`;

decisionRainfall.textContent =
    `${data.expected_rainfall ?? "--"} mm`;

// ======================================
// Weather Impact on Irrigation Panel
// ======================================

const weatherDecisionMoisture =
    document.getElementById("weatherDecisionMoisture");

const weatherDecisionRainProbability =
    document.getElementById("weatherDecisionRainProbability");

const weatherDecisionRainfall =
    document.getElementById("weatherDecisionRainfall");

const weatherDecisionRange =
    document.getElementById("weatherDecisionRange");


// Current Soil Moisture
if (weatherDecisionMoisture) {

    weatherDecisionMoisture.textContent =
        data.moisture !== null &&
        data.moisture !== undefined
            ? `${data.moisture}%`
            : "--";
}


// Rain Probability
if (weatherDecisionRainProbability) {

    weatherDecisionRainProbability.textContent =
        data.rain_probability !== null &&
        data.rain_probability !== undefined
            ? `${data.rain_probability}%`
            : "--";
}


// Expected Rainfall
if (weatherDecisionRainfall) {

    weatherDecisionRainfall.textContent =
        data.expected_rainfall !== null &&
        data.expected_rainfall !== undefined
            ? `${data.expected_rainfall} mm`
            : "--";
}


// Ideal Moisture Range
if (weatherDecisionRange) {

    weatherDecisionRange.textContent =
        data.ideal_range
            ? `${data.ideal_range.min}% - ${data.ideal_range.max}%`
            : "--";
}


// AI Health Report
// ======================================
// AI HEALTH REPORT
// ======================================

const report = data.aiReport || "AI report is being generated...";

const reportPage =
    pageTranslations[currentLanguage] || pageTranslations.en;

const formattedReport = report
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(
        "🌱 SoilIQ AI Farm Health Report",
        `<div class='report-title'>🌱 ${reportPage.farmHealth}</div>`
    )
    .replace(
        "Overall Health Status:",
        `<div class='report-heading'>❤️ ${reportPage.overallHealth}</div>`
    )
    .replace(
        "Crop Summary:",
        `<div class='report-heading'>🌱 ${reportPage.cropSummary}</div>`
    )
    .replace(
        "Environmental Analysis:",
        `<div class='report-heading'>🌦 ${reportPage.environmental}</div>`
    )
    .replace(
        "Regional Weather Impact:",
        `<div class='report-heading'>🌤 ${reportPage.regionalWeatherImpact}</div>`
    )
    .replace(
        "Irrigation Decision:",
        `<div class='report-heading'>💧 ${reportPage.irrigationDecision}</div>`
    )
    .replace(
        "Recommended Actions:",
        `<div class='report-heading'>✅ ${reportPage.recommendedActions}</div>`
    )
    .replace(
        /\n/g,
        "<br>"
    )
    .replace(
        /•\s*/g,
        "<br>• "
    );

aiReportElement.innerHTML = `
    <div class="ai-report-content">
        ${formattedReport}
    </div>
`;


      

    updateIrrigationBanner(data);
    
    }


function pushToChart(data)
{
  const label =
    data.timestamp ||
    new Date().toLocaleString();


  const charts = [
    {
      chart: moistureChart,
      value: data.moisture
    },
    {
      chart: temperatureChart,
      value: data.temperature
    },
    {
      chart: humidityChart,
      value: data.humidity
    },
    {
      chart: soilRawChart,
      value: data.soil_raw
    }
  ];


  charts.forEach(
    item =>
    {
      item.chart.data.labels.push(label);

      item.chart
        .data
        .datasets[0]
        .data
        .push(item.value);


      while (
        item.chart.data.labels.length > 50
      )
      {
        item.chart.data.labels.shift();

        item.chart
          .data
          .datasets[0]
          .data
          .shift();
      }


      item.chart.update();
    }
  );
}


    function applyData(data)
    {
      console.log(
        "Applying sensor data:",
        data
      );

      updateCards(data);

      pushToChart(data);
    }


    async function loadHistory()
    {
      try
      {
        const response =
          await fetch("/api/sensor-data");

        const rows =
          await response.json();


        console.log(
          "Database history:",
          rows
        );


        const allCharts = [
  moistureChart,
  temperatureChart,
  humidityChart,
  soilRawChart
];

allCharts.forEach(
  chart =>
  {
    chart.data.labels = [];

    chart.data.datasets.forEach(
      dataset =>
      {
        dataset.data = [];
      }
    );
  }
);


        rows.forEach(
          row =>
          {
            pushToChart(row);
          }
        );


        if (rows.length > 0)
        {
          updateCards(
            rows[rows.length - 1]
          );
        }
      }
      catch (error)
      {
        console.error(
          "History loading error:",
          error
        );
      }
    }


    socket.on("connect", () =>
    {
      console.log(
        "🔌 Backend connected"
      );

      connectionStatus.textContent =
                t("backendConnected");
    });


    socket.on("disconnect", () =>
    {
      console.log(
        "Backend disconnected"
      );

      connectionStatus.textContent =
                t("backendDisconnected");
    });


    socket.on(
      "sensor-update",
      (data) =>
      {
        console.log(
          "📡 Live sensor update:",
          data
        );

        applyData(data);
      }
    );


    loadHistory();

    loadWeather();


function speakReport(){

const text=`
Hello Farmer.

This is your SoilIQ AI assistant.

`+
aiReportElement.innerText+
`

Thank you.

Have a productive farming day.
`;

speechSynthesis.cancel();

const speech=new SpeechSynthesisUtterance(text);

speech.lang="en-US";

speech.rate=0.95;

speech.pitch=1;

speech.volume=1;

speechSynthesis.speak(speech);

}

function downloadReport() {

    window.open("/api/download-report", "_blank");

}

function downloadDailyReport(){

    window.open(
        "/api/download-daily-report",
        "_blank"
    );

}

// ==========================================
// SoilIQ AI Chatbot
// ==========================================

const chatInput = document.getElementById("chatInput");

const sendChat = document.getElementById("sendChat");

const voiceButton = document.getElementById("voiceButton");

// ===============================
// Speech Recognition
// ===============================

let recognition = null;

if (
    "SpeechRecognition" in window ||
    "webkitSpeechRecognition" in window
){

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    recognition = new SpeechRecognition();

    recognition.lang =
    getLanguageConfig().recognition;

    recognition.interimResults = false;

    recognition.maxAlternatives = 1;

}

const chatMessages = document.getElementById("chatMessages");

async function askAI() {

    const question = chatInput.value.trim();

    if (!question) return;

    // User Message
    chatMessages.innerHTML += `
        <div class="user-message">
            ${question}
        </div>
    `;

    chatInput.value = "";

    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Loading Message
    chatMessages.innerHTML += `
        <div class="bot-message" id="typingMessage">
            🤖 ${t("thinking")}
        </div>
    `;

    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {

        const response = await fetch("/api/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
    question: question,
    language: currentLanguage
})

        });

        const result = await response.json();

        const formattedAnswer = result.answer
    .replace(/\n/g, "<br>")
    .replace(/•/g, "<br>•");

        document.getElementById("typingMessage").remove();

        const messageDiv = document.createElement("div");

messageDiv.className = "bot-message";

messageDiv.innerHTML = `
    <div>${formattedAnswer}</div>
    <br>
    <button class="listen-btn">
    ${t("listen")}
</button>
`;

chatMessages.appendChild(messageDiv);

const listenButton = messageDiv.querySelector(".listen-btn");

listenButton.addEventListener("click", () => {
    speakChatResponse(result.answer, listenButton);
});

    }

    catch(err){

        document.getElementById("typingMessage").remove();

        chatMessages.innerHTML += `
            <div class="bot-message">
                Sorry, AI is currently unavailable.
            </div>
        `;

    }

    chatMessages.scrollTop = chatMessages.scrollHeight;

}

sendChat.addEventListener(

    "click",

    askAI

);

chatInput.addEventListener(

    "keypress",

    function(e){

        if(e.key==="Enter"){

            askAI();

        }

    }

);

function askQuickQuestion(question){

    document.getElementById("chatInput").value = question;

    document.getElementById("sendChat").click();

}

// ==========================================
// Voice Reply
// ==========================================

function speakChatResponse(text, button){

    // Agar already bol raha hai to stop karo
    if(isSpeaking){

        speechSynthesis.cancel();

        isSpeaking = false;

        if(button){
            button.innerHTML = t("listen");
        }

        return;
    }

    speechSynthesis.cancel();

    currentSpeech = new SpeechSynthesisUtterance(text);

    currentSpeech.lang =
    getLanguageConfig().speech;

    currentSpeech.rate = 0.95;
    currentSpeech.pitch = 1;
    currentSpeech.volume = 1;

    isSpeaking = true;

    if(button){
        button.innerHTML = "⏹ Stop";
    }

    currentSpeech.onend = () => {

        isSpeaking = false;

        if(button){
            button.innerHTML = t("listen");
        }

    };

    speechSynthesis.speak(currentSpeech);

}

// ==========================================
// Voice Input
// ==========================================

if(recognition && voiceButton){

    voiceButton.addEventListener("click",()=>{
recognition.lang =
    getLanguageConfig().recognition;
        voiceButton.innerHTML="🔴 Listening...";

        recognition.start();

    });

    recognition.onresult=(event)=>{

        const text=event.results[0][0].transcript;

        chatInput.value=text;

        voiceButton.innerHTML="🎤 Speak";

        askAI();

    };

    recognition.onerror=()=>{

        voiceButton.innerHTML="🎤 Speak";

        alert("Unable to recognize voice.");

    };

    recognition.onend=()=>{

        voiceButton.innerHTML="🎤 Speak";

    };

}
else if(voiceButton){

    voiceButton.disabled=true;

    voiceButton.innerHTML="❌ Voice Not Supported";

}

// =========================================================
// SOILIQ CHART MAXIMIZE / INTERACTIONS
// =========================================================

let expandedChartInstance = null;

const chartModal = document.getElementById("chartModal");
const chartModalTitle = document.getElementById("chartModalTitle");
const expandedCanvas = document.getElementById("expandedChart");
const chartModalClose = document.getElementById("chartModalClose");


// Get existing Chart.js chart
function getExistingChart(chartId) {

    const canvas = document.getElementById(chartId);

    if (!canvas) {
        console.warn("Canvas not found:", chartId);
        return null;
    }

    return Chart.getChart(canvas);
}


// Open chart
function openExpandedChart(chartId, title) {

    const originalChart = getExistingChart(chartId);

    if (!originalChart) {
        console.warn("Chart instance not found:", chartId);
        return;
    }

    // Check modal elements
    if (!chartModal || !chartModalTitle || !expandedCanvas) {
        console.error("Chart modal elements not found.");
        return;
    }

    // Set title
    chartModalTitle.textContent = title;

    // Show modal first
    chartModal.classList.add("active");
    document.body.style.overflow = "hidden";

    // Destroy previous expanded chart
    if (expandedChartInstance) {
        expandedChartInstance.destroy();
        expandedChartInstance = null;
    }

    // Wait until modal is visible before creating Chart.js
    requestAnimationFrame(() => {

        const ctx = expandedCanvas.getContext("2d");

        if (!ctx) {
            console.error("Could not get expanded chart canvas.");
            return;
        }

        // Safely copy only the required chart data
        const chartData = {
            labels: [...(originalChart.data.labels || [])],

            datasets: originalChart.data.datasets.map(dataset => ({
                label: dataset.label || "",

                data: [...(dataset.data || [])],

                borderColor: dataset.borderColor,
                backgroundColor: dataset.backgroundColor,

                borderWidth: dataset.borderWidth || 2,

                pointRadius: 3,
                pointHoverRadius: 6,

                tension: dataset.tension ?? 0.35,

                fill: dataset.fill ?? false
            }))
        };

        // Create enlarged chart
        expandedChartInstance = new Chart(ctx, {

            type: originalChart.config.type || "line",

            data: chartData,

            options: {

                responsive: true,

                maintainAspectRatio: false,

                animation: {
                    duration: 600,
                    easing: "easeOutQuart"
                },

                interaction: {
                    mode: "index",
                    intersect: false
                },

                plugins: {

                    legend: {
                        display: true,

                        labels: {
                            font: {
                                size: 14,
                                weight: "600"
                            },

                            padding: 18
                        }
                    },

                    tooltip: {
                        enabled: true,

                        backgroundColor: "rgba(15, 23, 42, 0.95)",

                        titleFont: {
                            size: 14,
                            weight: "700"
                        },

                        bodyFont: {
                            size: 13
                        },

                        padding: 12,

                        cornerRadius: 10,

                        displayColors: true
                    }
                },

                scales: {

                    x: {
                        grid: {
                            color: "rgba(148, 163, 184, 0.15)"
                        },

                        ticks: {
                            font: {
                                size: 12
                            },

                            maxRotation: 45,
                            minRotation: 30
                        }
                    },

                    y: {
                        grid: {
                            color: "rgba(148, 163, 184, 0.15)"
                        },

                        ticks: {
                            font: {
                                size: 12
                            }
                        }
                    }
                }
            }
        });

        // Force correct size
        setTimeout(() => {

            if (expandedChartInstance) {
                expandedChartInstance.resize();
                expandedChartInstance.update("none");
            }

        }, 100);

    });
}


// Close chart
function closeExpandedChart() {

    chartModal.classList.remove("active");

    document.body.style.overflow = "";

    if (expandedChartInstance) {

        expandedChartInstance.destroy();

        expandedChartInstance = null;

    }

}

// Close using X button
if (chartModalClose) {
    chartModalClose.addEventListener("click", () => {
        closeExpandedChart();
    });
}


// Close using Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeExpandedChart();
    }

});


// Close when clicking outside the chart
if (chartModal) {

    chartModal.addEventListener("click", (event) => {

        if (event.target === chartModal) {
            closeExpandedChart();
        }

    });

}


// =========================================================
// SOILIQ CHART CLICK INTERACTIONS
// =========================================================

document.querySelectorAll(".chart-card").forEach(card => {

    const chartId = card.dataset.chartId;

    if (!chartId) return;

    // -----------------------------------------
    // GET CHART TITLE
    // -----------------------------------------

    const heading =
        card.querySelector(".chart-card-header h2");

    const title =
        heading
            ? heading.textContent.trim()
            : "Historical Chart";


    // -----------------------------------------
    // EXPAND BUTTON
    // -----------------------------------------

    const expandButton =
        card.querySelector(".chart-expand-icon");

    if (expandButton) {

        expandButton.addEventListener("click", function(event) {

            event.preventDefault();
            event.stopPropagation();

            console.log("Fullscreen clicked:", chartId);

            openExpandedChart(chartId, title);

        });

    }


    // -----------------------------------------
    // CLICK ON CHART ONLY
    // -----------------------------------------

    const canvas =
        card.querySelector("canvas");

    if (canvas) {

        canvas.addEventListener("click", function(event) {

            event.preventDefault();
            event.stopPropagation();

            console.log("Chart clicked:", chartId);

            openExpandedChart(chartId, title);

        });

    }


    // -----------------------------------------
    // DO NOT OPEN FULLSCREEN WHEN
    // CLICKING AI BUTTON
    // -----------------------------------------

    const aiButton =
        card.querySelector(".chart-ai-btn");

    if (aiButton) {

        aiButton.addEventListener("click", function(event) {

            event.preventDefault();
            event.stopPropagation();

        });

    }


    // -----------------------------------------
    // DO NOT OPEN FULLSCREEN WHEN
    // CLICKING LISTEN BUTTON
    // -----------------------------------------

    card.addEventListener("click", function(event) {

        if (
            event.target.closest(".chart-ai-btn") ||
            event.target.closest(".listen-btn")
        ) {

            event.stopPropagation();

        }

    });

});

// =========================================================
// INITIALIZE LANGUAGE SYSTEM
// =========================================================

function arrangeDashboardSections() {

    const weather =
        document.getElementById("weather");

    const analytics =
        document.getElementById("analytics");

    const chat =
        document.querySelector(".ai-chat-card");

    const dashboardGrid =
        document.querySelector(".dashboard-grid");

    const leftColumn =
        document.querySelector(".dashboard-grid > div:first-child");

    if (!weather || !analytics || !chat || !dashboardGrid || !leftColumn) {
        return;
    }

    dashboardGrid.parentElement.insertBefore(
        chat,
        dashboardGrid.nextSibling
    );
    dashboardGrid.parentElement.insertBefore(
        analytics,
        chat.nextSibling
    );
}

document.addEventListener(
    "DOMContentLoaded",
    function () {

        arrangeDashboardSections();
        createLanguageSelector();

        setTimeout(() => {

            applyLanguage();

        }, 300);

    }
);