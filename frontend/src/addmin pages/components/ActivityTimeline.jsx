import "./ActivityTimeline.css";

const activities = [
  {
    title: "Skill Exchange Completed",
    detail: "Marcus swapped with Sarah",
    time: "10 mins ago",
  },
  {
    title: "New Report",
    detail: "User reported for inactivity",
    time: "1 hour ago",
  },
  {
    title: "System Maintenance",
    detail: "Database optimized successfully",
    time: "4 hours ago",
  },
  {
    title: "Milestone Reached",
    detail: "10,000 verified users",
    time: "Yesterday",
  },
];

function ActivityTimeline() {
  return (
    <div className="activity-panel">
      <h2>Recent Activities</h2>

      {activities.map((item, index) => (
        <div className="activity-card" key={index}>
          <div className="dot"></div>

          <div>
            <h4>{item.title}</h4>
            <p>{item.detail}</p>
            <small>{item.time}</small>
          </div>
        </div>
      ))}

      <div className="quick-actions">
        <h3>Quick Actions</h3>

        <button>Broadcast</button>
        <button>Backup</button>
      </div>
    </div>
  );
}

export default ActivityTimeline;