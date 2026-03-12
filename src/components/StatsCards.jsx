import { calcAge } from "../utils";
import "./StatsCards.css";

export default function StatsCards({ students, displayedCount }) {
  const deptCount = [...new Set(students.map((s) => s.department))].length;
  const avgAge =
    students.length
      ? Math.round(
          students.reduce((sum, s) => sum + calcAge(s.dob), 0) / students.length
        )
      : 0;

  const cards = [
    { label: "Total Students", value: students.length,  icon: "👥", color: "#6366f1" },
    { label: "Departments",    value: deptCount,         icon: "🏫", color: "#8b5cf6" },
    { label: "Showing",        value: displayedCount,    icon: "🔍", color: "#06b6d4" },
    { label: "Avg. Age",       value: avgAge,            icon: "📊", color: "#10b981" },
  ];

  return (
    <div className="stats-grid">
      {cards.map((c) => (
        <div className="stat-card" key={c.label}>
          <div className="stat-card__icon">{c.icon}</div>
          <div className="stat-card__value" style={{ color: c.color }}>
            {c.value}
          </div>
          <div className="stat-card__label">{c.label}</div>
        </div>
      ))}
    </div>
  );
}