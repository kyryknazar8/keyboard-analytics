"use client";
import { useEffect } from "react";
import { observer } from "mobx-react-lite";
import { keyStore } from "../../store/KeyStore";
import { toJS } from "mobx";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ClientPage = observer(({ initialStats }: { initialStats: any[] }) => {
  useEffect(() => {
  keyStore.connect();
  keyStore.setInitialStats(initialStats);

  const handleKeyPress = (e: KeyboardEvent) => {
    keyStore.sendKeyPress(e.key);
  };

  window.addEventListener("keydown", handleKeyPress);
  return () => window.removeEventListener("keydown", handleKeyPress);
}, []);


  const data = toJS(keyStore.stats);

  const handleClear = async () => {
    try {
      await fetch("http://localhost:3001/keys/clear", { method: "DELETE" });
      keyStore.setInitialStats([]); 
    } catch (e) {
      console.error("Cleaning error:", e);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center", fontSize: 20 }}>
        KEYBOARD-ANALYTICS
      </h1>
      <p style={{ textAlign: "center" }}>
        Press the keys and statistics are updated
      </p>

      <div style={{ textAlign: "center", marginTop: 20 }}>
        <button
          onClick={handleClear}
          style={{
            backgroundColor: "#ff4d4f",
            color: "#fff",
            border: "none",
            padding: "10px 20px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Clear statistics
        </button>
      </div>

      <div style={{ width: "100%", height: 500, marginTop: 50 }}>
  <ResponsiveContainer>
    <BarChart
      data={data}
      layout="vertical"
      margin={{ top: 20, right: 30, left: 100, bottom: 20 }}
    >
      <XAxis
        type="number"
        tick={{ fontSize: 16, fill: "#555" }} 
        label={{
          value: "Pressed count",
          position: "bottom",
          offset: 0,
          style: { fill: "#0086f3ff", fontSize: 18, fontWeight: "bold" },
        }}
      />

      <YAxis
        type="category"
        dataKey="key"
        tick={{ fontSize: 16, fill: "#0086f3ff" }}
        label={{
          value: "Keys",
          angle: -90,
          position: "insideLeft",
          style: { fill: "#0086f3ff", fontSize: 18, fontWeight: "bold" },
        }}
      />

      <Tooltip
  contentStyle={{
    backgroundColor: "#f9f9f9",
    border: "1px solid #0086f3ff",
    fontSize: "26px",
  }}
  labelStyle={{
    color: "#0086f3ff", 
    fontWeight: "bold",
  }}
  itemStyle={{
    color: "#ff4d4f", 
    fontWeight: "bold",
  }}
/>


      <Bar dataKey="count" fill="#0086f3ff" radius={[4, 4, 4, 4]} />
    </BarChart>
  </ResponsiveContainer>
</div>


      <div style={{ marginTop: 40, textAlign: "center" }}>
  {data.map((item) => (
    <a
      key={item.key}
      href={`/key/${encodeURIComponent(item.key)}`}
      style={{
        display: "inline-block",
        margin: "6px",
        padding: "6px 12px",
        border: "1px solid #ddd",
        borderRadius: "6px",
        textDecoration: "none",
        color: "#0086f3ff",
        fontWeight: "bold",
      }}
    >
      {item.key.toUpperCase()} ({item.count})
    </a>
  ))}
</div>

    </div>
  );
});

export default ClientPage;
