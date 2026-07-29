import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import "./SkillInsightCard.css";
import { getTopTeachSkills } from "../API/skill.api";

export default function SkillInsightCard() {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const res = await getTopTeachSkills();
      setSkills(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="skill-chart-card">
      <div className="skill-chart-header">
        <div>
          <h2>📊 Platform Skill Insights</h2>
          <p>Top 10 most taught skills on SkillThread</p>
        </div>

        <div className="skill-count">{skills.length} Skills</div>
      </div>

      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={340}>
          <BarChart
            data={skills}
            layout="vertical"
            margin={{
              top: 10,
              right: 30,
              left: 20,
              bottom: 10,
            }}
          >
            {/* Gradient */}
            <defs>
              <linearGradient id="skillGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#7A4E2E" />
                <stop offset="100%" stopColor="#9A6A45" />
              </linearGradient>
            </defs>

            <CartesianGrid horizontal={false} stroke="var(--border-light)" />

            <XAxis type="number" hide />

            <YAxis
              type="category"
              dataKey="skill"
              width={120}
              tick={{
                fill: "var(--text-primary)",
                fontSize: 14,
                fontWeight: 600,
              }}
            />

            <Tooltip
              cursor={{
                fill: "rgba(122,78,46,0.06)",
              }}
              contentStyle={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "14px",
                boxShadow: "var(--shadow-md)",
              }}
              labelStyle={{
                color: "var(--text-primary)",
                fontWeight: 600,
              }}
              itemStyle={{
                color: "var(--primary)",
              }}
            />

            <Bar
              dataKey="count"
              fill="url(#skillGradient)"
              radius={[0, 10, 10, 0]}
              barSize={22}
              animationDuration={1200}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
