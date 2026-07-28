import React from "react";
import "./ASkillChartCard.css";

export default function ASkillChartCard({ chartData = [] }) {
  // Default values to render sample bars if backend array isn't formatted yet
  const defaultBars = [55, 65, 80, 85, 45, 60, 75];
  const barHeights =
    chartData && chartData.length > 0 ? chartData : defaultBars;

  return (
    <div className="glass-card chart-card">
      <div className="card-title">New Skill Registrations (Last 7 Days)</div>
      <div className="chart-placeholder">
        {barHeights.map((height, index) => (
          <div
            key={index}
            className="chart-bar"
            style={{
              height: typeof height === "number" ? `${height}%` : "50%",
            }}
            title={`Day ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
