import React from "react";
import "./ASystemAlertsCard.css";

export default function ASystemAlertsCard({ alerts = [] }) {
  return (
    <div className="glass-card alerts-card">
      <div className="card-title">System Alerts & News</div>
      <div className="alerts-container">
        {!alerts || alerts.length === 0 ? (
          <p style={{ color: "var(--text-secondary, #777)", fontSize: "14px" }}>
            All systems operational. No active alerts.
          </p>
        ) : (
          alerts.map((alert, index) => (
            <div
              key={alert.id || index}
              className={`alert-banner alert--${alert.type || "primary"}`}
            >
              <span className="alert-icon">
                {alert.type === "success"
                  ? "●"
                  : alert.type === "primary"
                    ? "✦"
                    : "⚙"}
              </span>
              <div className="alert-text">
                <strong>{alert.title ? `${alert.title}: ` : ""}</strong>
                {alert.message || alert.text}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
