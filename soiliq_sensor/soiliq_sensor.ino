#include <WiFi.h>
#include <HTTPClient.h>
#include <DHT.h>

// WIFI SETTINGS
const char* ssid = "Yug24";
const char* password = "24052005";

// YOUR CURRENT LAPTOP IP
const char* serverURL =
"http://10.228.76.215:3000/api/sensor-data";

// SENSOR PINS
#define SOIL_PIN 32
#define DHTPIN 4
#define DHTTYPE DHT22

DHT dht(DHTPIN, DHTTYPE);

int readSoil()
{
  int sum = 0;

  for (int i = 0; i < 10; i++)
  {
    sum += analogRead(SOIL_PIN);
    delay(10);
  }

  return sum / 10;
}

void connectWiFi()
{
  Serial.println();
  Serial.print("Connecting to WiFi");

  WiFi.mode(WIFI_STA);
  WiFi.begin(ssid, password);

  while (WiFi.status() != WL_CONNECTED)
  {
    delay(500);
    Serial.print(".");
  }

  Serial.println();
  Serial.println("WiFi Connected!");

  Serial.print("ESP32 IP Address: ");
  Serial.println(WiFi.localIP());
}

void setup()
{
  Serial.begin(115200);

  dht.begin();

  analogReadResolution(12);

  connectWiFi();
}

void loop()
{
  if (WiFi.status() != WL_CONNECTED)
  {
    Serial.println("WiFi lost. Reconnecting...");
    connectWiFi();
  }

  int soilRaw = readSoil();

  int soilPercent = map(
  soilRaw,
  2830,
  1490,
  0,
  100
);

  soilPercent = constrain(
    soilPercent,
    0,
    100
  );

  float temperature = dht.readTemperature();
  float humidity = dht.readHumidity();

  if (isnan(temperature) || isnan(humidity))
  {
    Serial.println("DHT22 read error");
    delay(2000);
    return;
  }

  Serial.println("-------------");

  Serial.print("Soil RAW: ");
  Serial.println(soilRaw);

  Serial.print("Soil Moisture: ");
  Serial.print(soilPercent);
  Serial.println(" %");

  Serial.print("Temperature: ");
  Serial.print(temperature);
  Serial.println(" C");

  Serial.print("Humidity: ");
  Serial.print(humidity);
  Serial.println(" %");

  String json = "{";

  json += "\"moisture\":";
  json += String(soilPercent);
  json += ",";

  json += "\"soil_raw\":";
  json += String(soilRaw);
  json += ",";

  json += "\"temperature\":";
  json += String(temperature, 2);
  json += ",";

  json += "\"humidity\":";
  json += String(humidity, 2);

  json += "}";

  Serial.println("Sending JSON:");
  Serial.println(json);

  HTTPClient http;

  http.begin(serverURL);

  http.addHeader(
    "Content-Type",
    "application/json"
  );

  http.setTimeout(10000);

  int responseCode = http.POST(json);

  if (responseCode > 0)
  {
    Serial.print("Server Response Code: ");
    Serial.println(responseCode);

    String response = http.getString();

    Serial.print("Server Response: ");
    Serial.println(response);
  }
  else
  {
    Serial.print("HTTP Error: ");
    Serial.println(responseCode);

    Serial.print("Error: ");
    Serial.println(
      http.errorToString(responseCode)
    );
  }

  http.end();

  delay(15000);
}