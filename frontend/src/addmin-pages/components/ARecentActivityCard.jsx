import React from "react";
import "./ARecentActivityCard.css";

export default function ARecentActivityCard({ activities = [] }) {
  return (
    <div className="glass-card activity-card">
      <div className="card-title">Recent Activity Log</div>

      <div className="activity-list">
        {activities.length === 0 ? (
          <p className="empty-message">No recent activities logged.</p>
        ) : (
          activities.map((item, index) => (
            <div className="activity-item" key={index}>
              <div className="avatar">{item.icon}</div>

              <div className="activity-info">
                <strong>{item.title}</strong>

                <p>{item.description}</p>

                <small>{new Date(item.createdAt).toLocaleString()}</small>
              </div>

              <div className={`badge-tag ${item.type}`}>{item.type}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
