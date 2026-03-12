import "./DeptChip.css";

const DEPT_COLORS = {
  "Computer Science":       { bg: "#e0f2fe", fg: "#0369a1" },
  "Electronics":            { bg: "#fef9c3", fg: "#92400e" },
  "Mechanical":             { bg: "#fce7f3", fg: "#9d174d" },
  "Civil":                  { bg: "#dcfce7", fg: "#166534" },
  "Information Technology": { bg: "#ede9fe", fg: "#5b21b6" },
  "Biotechnology":          { bg: "#ffedd5", fg: "#9a3412" },
  "Chemical":               { bg: "#cffafe", fg: "#155e75" },
  "Aerospace":              { bg: "#f0fdf4", fg: "#14532d" },
};

/**
 * DeptChip — coloured pill badge for a department name.
 */
export default function DeptChip({ dept }) {
  const { bg, fg } = DEPT_COLORS[dept] || { bg: "#f1f5f9", fg: "#334155" };
  return (
    <span
      className="dept-chip"
      style={{ background: bg, color: fg }}
    >
      {dept}
    </span>
  );
}