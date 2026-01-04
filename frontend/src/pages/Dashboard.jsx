// src/pages/Dashboard.jsx
import React from "react";

export default function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome to your responsive weather app dashboard!</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1rem",
        }}
      >
        <div
          style={{
            background: "#5c2e2eff",
            padding: "1rem",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            color: "#fff",
          }}
        >
          Weather Today
        </div>

        <div
          style={{
            background: "#fff",
            padding: "1rem",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          Weekly Forecast
        </div>

        <div
          style={{
            background: "#fff",
            padding: "1rem",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          Temperature Graph
        </div>
      </div>
    </div>
  );
}
