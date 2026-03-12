import { useState, useEffect } from "react";
import { DEPARTMENTS } from "../data/students";
import { downloadCSV }  from "../utils";
import "./Toolbar.css";

export default function Toolbar({
  search,
  setSearch,
  deptFilter,
  setDeptFilter,
  displayedRows,
}) {

  const [draft, setDraft] = useState(search);

  useEffect(() => {
    const t = setTimeout(() => setSearch(draft), 400);
    return () => clearTimeout(t);
  }, [draft]);

  useEffect(() => {
    setDraft(search);
  }, [search]);

  return (
    <div className="toolbar">

      {/* Search */}
      <div className="toolbar__search-wrap">
        <span className="toolbar__search-icon">🔍</span>
        <input
          className="toolbar__search"
          placeholder="Search name, email, dept…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        {draft && (
          <button
            className="toolbar__clear-btn"
            onClick={() => { setDraft(""); setSearch(""); }}
            title="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      <select
        className="toolbar__select"
        value={deptFilter}
        onChange={(e) => setDeptFilter(e.target.value)}
      >
        <option value="">All Departments</option>
        {DEPARTMENTS.map((d) => (
          <option key={d}>{d}</option>
        ))}
      </select>

      {/* Export */}
      <button
        className="toolbar__export-btn"
        onClick={() => downloadCSV(displayedRows)}
      >
        📥 Export CSV
      </button>

    </div>
  );
}