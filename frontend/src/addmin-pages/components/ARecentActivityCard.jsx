import React from "react";
import "./ARecentActivityCard.css";

export default function ARecentActivityCard({ activities = [] }) {
  return (
    <div className="glass-card activity-card">
      <div className="card-title">Recent Activity Log</div>
      <div className="activity-list">
        {!activities || activities.length === 0 ? (
          <p style={{ color: "var(--text-secondary, #777)", fontSize: "14px" }}>
            No recent activities logged.
          </p>
        ) : (
          activities.map((item, index) => (
            <div className="activity-item" key={item.id || index}>
              <div className="avatar">
                {item.userName ? item.userName.charAt(0).toUpperCase() : "U"}
              </div>
              <div className="activity-info">
                <strong>{item.userName || "User"}</strong>{" "}
                {item.action || "performed action"}{" "}
                <span>{item.target ? `: ${item.target}` : ""}</span>
                <small>{item.timeAgo || item.createdAt || "Recently"}</small>
              </div>
              <div className="badge-tag">{item.categoryTag || "•"}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
