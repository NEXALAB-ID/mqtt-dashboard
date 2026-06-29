// NOTE: This example is for testing purposes only.
// - Uses a public MQTT broker (broker.hivemq.com). Anyone can publish or subscribe to the same topic.
//   For production, use your own private broker (e.g., Mosquitto).
// - Do not commit your actual WiFi credentials to GitHub.
//   Replace YOUR_SSID and YOUR_PASSWORD locally, and revert before pushing.

#include <WiFi.h>
#include <PubSubClient.h>

const char* ssid        = "YOUR_SSID";
const char* password    = "YOUR_PASSWORD";
const char* mqtt_server = "broker.hivemq.com";
const int   mqtt_port   = 1883;
const char* topic       = "nexalab/dashboard";

WiFiClient espClient;
PubSubClient client(espClient);

void connectWiFi() {
  Serial.print("Connecting to WiFi...");
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi connected!");
}

void connectMQTT() {
  while (!client.connected()) {
    Serial.print("Connecting to MQTT...");
    if (client.connect("ESP32Dashboard")) {
      Serial.println(" Connected!");
    } else {
      Serial.print(" Failed, rc=");
      Serial.println(client.state());
      delay(2000);
    }
  }
}

void setup() {
  Serial.begin(115200);
  connectWiFi();
  client.setServer(mqtt_server, mqtt_port);
}

void loop() {
  if (!client.connected()) connectMQTT();
  client.loop();

  // Simulated sensor data
  float temperature = 25.0 + random(-50, 50) / 10.0;
  float humidity    = 60.0 + random(-100, 100) / 10.0;

  String payload = "{\"temperature\":" + String(temperature, 1) +
                   ",\"humidity\":" + String(humidity, 1) + "}";

  client.publish(topic, payload.c_str());
  Serial.println("Published: " + payload);

  delay(3000);
}
