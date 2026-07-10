import React from "react";
import "./StatCard.css";

const StatCard = ({
  icon,
  title,
  value,
  growth,
  color = "#6C63FF",
}) => {
  return (
    <div className="stat-card">

      <div
        className="stat-icon"
        style={{ background: color }}
      >
        {icon}
      </div>

      <div className="stat-content">
        <h2>{value}</h2>
        <p>{title}</p>

        <span className="growth">
          ↑ {growth}
        </span>
      </div>

    </div>
  );
};

export default StatCard;