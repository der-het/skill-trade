import "./ASkillChartCard.css";

export default function ASkillChartCard({ chartData = [] }) {
  const maxCount =
    chartData.length > 0 ? Math.max(...chartData.map((item) => item.count)) : 1;

  return (
    <div className="glass-card chart-card">
      <div className="card-title">New Skill Registrations (Last 7 Days)</div>

      <div className="chart-placeholder">
        {chartData.map((item, index) => (
          <div key={index} className="chart-item">
            <div
              className="chart-bar"
              style={{
                height: `${(item.count / maxCount) * 100}%`,
              }}
              title={`${item.day}: ${item.count}`}
            ></div>

            <span className="chart-label">{item.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
