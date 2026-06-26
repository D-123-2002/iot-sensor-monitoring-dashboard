import { useEffect, useState } from "react";

function App() {
  const [sensor, setSensor] = useState(null);

  async function loadData() {
    try {
      const res = await fetch(
        "http://127.0.0.1:8000/sensor/live"
      );

      const data = await res.json();

      setSensor(data);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    loadData();

    const interval = setInterval(loadData, 3000);

    return () => clearInterval(interval);
  }, []);

  const statusColor =
    sensor?.temperature > 35
      ? "#ff4d4d"
      : "#22c55e";

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#0f172a,#1e293b)",
        color: "white",
        padding: "40px",
        fontFamily: "Segoe UI",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "42px",
          marginBottom: "30px",
        }}
      >
        IoT Sensor Monitoring Dashboard
      </h1>

      <div
        style={{
          display: "flex",
          gap: "25px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <Card
          title="🌡 Temperature"
          value={
            sensor
              ? `${sensor.temperature} °C`
              : "Loading..."
          }
        />

        <Card
          title="💧 Humidity"
          value={
            sensor
              ? `${sensor.humidity}%`
              : "Loading..."
          }
        />

        <div
          style={{
            width: 280,
            background: "#111827",
            borderRadius: 20,
            padding: 30,
            textAlign: "center",
            boxShadow:
              "0 10px 30px rgba(0,0,0,.4)",
          }}
        >
          <h3>Status</h3>

          <div
            style={{
              marginTop: 25,
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: statusColor,
              marginInline: "auto",
            }}
          />

          <h2>
            {sensor?.status || "Waiting"}
          </h2>
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          marginTop: 50,
          opacity: 0.7,
        }}
      >
        Auto refresh every 3 seconds
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div
      style={{
        width: 280,
        background: "#111827",
        borderRadius: 20,
        padding: 30,
        textAlign: "center",
        boxShadow:
          "0 10px 30px rgba(0,0,0,.4)",
      }}
    >
      <h3>{title}</h3>

      <h1
        style={{
          marginTop: 25,
          fontSize: 40,
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default App;