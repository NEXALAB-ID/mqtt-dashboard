const brokerUrl = "wss://broker.hivemq.com:8884/mqtt";
const topic     = "nexalab/dashboard";

const temperatureEl = document.getElementById("temperature");
const humidityEl    = document.getElementById("humidity");
const statusEl      = document.getElementById("status");

// Chart setup
const ctx = document.getElementById("chart").getContext("2d");
const chart = new Chart(ctx, {
  type: "line",
  data: {
    labels: [],
    datasets: [
      {
        label: "Temperature (°C)",
        data: [],
        borderColor: "#38bdf8",
        backgroundColor: "rgba(56, 189, 248, 0.1)",
        tension: 0.4,
        fill: true,
      },
      {
        label: "Humidity (%)",
        data: [],
        borderColor: "#a78bfa",
        backgroundColor: "rgba(167, 139, 250, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: "#94a3b8" },
      },
    },
    scales: {
      x: {
        ticks: { color: "#94a3b8" },
        grid: { color: "#1e3a5f" },
      },
      y: {
        ticks: { color: "#94a3b8" },
        grid: { color: "#1e3a5f" },
      },
    },
  },
});

const maxDataPoints = 20;

function addData(temperature, humidity) {
  const time = new Date().toLocaleTimeString();

  chart.data.labels.push(time);
  chart.data.datasets[0].data.push(temperature);
  chart.data.datasets[1].data.push(humidity);

  if (chart.data.labels.length > maxDataPoints) {
    chart.data.labels.shift();
    chart.data.datasets[0].data.shift();
    chart.data.datasets[1].data.shift();
  }

  chart.update();
}

// MQTT connection
const client = mqtt.connect(brokerUrl);

client.on("connect", () => {
  statusEl.textContent = "Connected to broker";
  statusEl.style.color = "#22c55e";
  client.subscribe(topic);
});

client.on("message", (topic, message) => {
  try {
    const data = JSON.parse(message.toString());
    temperatureEl.textContent = data.temperature.toFixed(1);
    humidityEl.textContent    = data.humidity.toFixed(1);
    addData(data.temperature, data.humidity);
  } catch (e) {
    console.error("Failed to parse message:", e);
  }
});

client.on("error", (err) => {
  statusEl.textContent = "Connection error";
  statusEl.style.color = "#ef4444";
  console.error(err);
});

client.on("offline", () => {
  statusEl.textContent = "Disconnected";
  statusEl.style.color = "#ef4444";
});
