<div align="center">

<img src="https://raw.githubusercontent.com/NEXALAB-ID/.github/main/assets/banner.png" width="100%" alt="NEXALAB ID Banner"/>

<p>&nbsp;</p>

[![Organization](https://img.shields.io/badge/GitHub-NEXALAB--ID-0ea5e9?style=for-the-badge&logo=github&logoColor=white)](https://github.com/NEXALAB-ID)
[![Board](https://img.shields.io/badge/Board-ESP32-000000?style=for-the-badge&logo=espressif&logoColor=white)](#)
[![Language](https://img.shields.io/badge/Language-C++-00599C?style=for-the-badge&logo=cplusplus&logoColor=white)](#)
[![Web](https://img.shields.io/badge/Web-HTML%20%7C%20CSS%20%7C%20JS-38bdf8?style=for-the-badge)](#)
[![License](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)](#)

</div>

<br/>

---

## About

**mqtt-dashboard** is a simple real-time web dashboard for monitoring ESP32 sensor data via MQTT. The ESP32 publishes simulated temperature and humidity data to an MQTT broker, and the dashboard displays it live in a browser with a line chart.

No wiring required — sensor data is simulated in the ESP32 sketch.

---

## Contents

| Folder | File | Description |
|:-------|:-----|:------------|
| `esp32/` | `mqtt_sensor_publish.ino` | ESP32 sketch that publishes simulated sensor data via MQTT |
| `dashboard/` | `index.html` | Main dashboard page |
| `dashboard/` | `style.css` | Dashboard styling |
| `dashboard/` | `script.js` | MQTT connection and real-time chart logic |

---

## Notes

> **MQTT Broker Disclaimer** — This project uses a public MQTT broker (`broker.hivemq.com`) for testing purposes only. Public brokers are not secure — anyone can publish or subscribe to the same topic. For production use, set up your own private broker (e.g., [Mosquitto](https://mosquitto.org/)).

> **WiFi Credentials Warning** — Do not commit your actual WiFi credentials to GitHub. Replace `YOUR_SSID` and `YOUR_PASSWORD` locally, and revert before pushing.

> **Simulated Data** — The ESP32 sketch uses randomly generated temperature and humidity values. To use real sensor data, replace the simulated values with your sensor's read function.

---

## Requirements

**ESP32 side:**
- ESP32 board (any variant)
- [Arduino IDE](https://www.arduino.cc/en/software) with ESP32 board support installed
- Library: `PubSubClient` — install via Arduino Library Manager

**Dashboard side:**
- Any modern web browser
- Internet connection (to reach the public MQTT broker)

---

## Getting Started

1. Clone this repository
   ```bash
   git clone https://github.com/NEXALAB-ID/mqtt-dashboard.git
   ```

2. **ESP32 setup:**
   - Open `esp32/mqtt_sensor_publish.ino` in Arduino IDE
   - Replace `YOUR_SSID` and `YOUR_PASSWORD` with your WiFi credentials
   - Upload to your ESP32

3. **Dashboard setup:**
   - Open `dashboard/index.html` in your browser
   - Data will appear automatically once the ESP32 is connected and publishing

---

## Project Structure

```
mqtt-dashboard/
├── esp32/
│   └── mqtt_sensor_publish.ino
└── dashboard/
    ├── index.html
    ├── style.css
    └── script.js
```

---

## Contributing

Found a bug or want to improve the dashboard? Feel free to open a [Discussion](https://github.com/NEXALAB-ID/discussions/discussions) or submit a Pull Request.

---

<div align="center">

<sub>Part of NEXALAB ID &nbsp;·&nbsp; <strong>Innovate | Build | Connect</strong></sub>

</div>
