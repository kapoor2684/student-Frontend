import { calcAge } from "../utils";
import DeptChip    from "../components/DeptChip";
import "./StudentTable.css";

const COLUMNS = [
  { label: "#",           key: null },
  { label: "Name",        key: "name" },
  { label: "Email",       key: "email" },
  { label: "Phone",       key: "phone" },
  { label: "DOB",         key: "dob" },
  { label: "Age",         key: "age" },
  { label: "Department",  key: "department" },
  { label: "Actions",     key: null },
];

function avatarBg(id) {
  const h1 = (id * 67) % 360;
  const h2 = (id * 67 + 40) % 360;
  return `linear-gradient(135deg,hsl(${h1},70%,60%),hsl(${h2},70%,50%))`;
}

function initials(name) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/**
 * StudentTable — full data table with shimmer loading, empty state,
 * sortable columns, edit/delete actions, and a result-count footer.
 */
export default function StudentTable({
  displayed,
  totalCount,
  loading,
  saving,
  sortCfg,
  toggleSort,
  onEdit,
  onDelete,
}) {
  const SortIcon = ({ col }) => {
    if (!col.key) return null;
    if (sortCfg.key !== col.key) return <span className="sort-icon">↕</span>;
    return <span className="sort-icon">{sortCfg.dir === "asc" ? "↑" : "↓"}</span>;
  };

  return (
    <div className="student-table-wrapper">
      <div className="student-table-scroll">
        <table className="student-table">

          {/* ── Head ── */}
          <thead>
            <tr>
              {COLUMNS.map((col) => (
                <th
                  key={col.label}
                  className={col.key ? "sortable" : ""}
                  onClick={col.key ? () => toggleSort(col.key) : undefined}
                >
                  {col.label}
                  <SortIcon col={col} />
                </th>
              ))}
            </tr>
          </thead>

          {/* ── Body ── */}
          <tbody>
            {loading ? (
              /* Shimmer rows */
              Array.from({ length: 6 }).map((_, i) => (
                <tr key={i}>
                  {Array.from({ length: 8 }).map((_, j) => (
                    <td key={j} style={{ padding: "14px 16px" }}>
                      <div
                        className="shimmer-cell"
                        style={{ width: j === 0 ? "30px" : j === 7 ? "80px" : "100%" }}
                      />
                    </td>
                  ))}
                </tr>
              ))
            ) : displayed.length === 0 ? (
              /* Empty state */
              <tr>
                <td colSpan={8}>
                  <div className="table-empty">
                    <div className="table-empty__icon">🔍</div>
                    <div className="table-empty__title">No students found</div>
                    <div className="table-empty__hint">
                      Try adjusting your search or filters
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              /* Data rows */
              displayed.map((s, idx) => (
                <tr key={s.id}>
                  <td className="td-index">{String(idx + 1).padStart(2, "0")}</td>

                  {/* Name + avatar */}
                  <td>
                    <div className="name-cell">
                      <div
                        className="name-avatar"
                        style={{ background: avatarBg(s.id) }}
                      >
                        {initials(s.name)}
                      </div>
                      <span className="name-text">{s.name}</span>
                    </div>
                  </td>

                  <td className="td-email">{s.email}</td>
                  <td className="td-phone">{s.phone}</td>
                  <td className="td-dob">{s.dob}</td>

                  {/* Age */}
                  <td>
                    <span className="age-badge">{calcAge(s.dob)}</span>
                  </td>

                  {/* Department */}
                  <td>
                    <DeptChip dept={s.department} />
                  </td>

                  {/* Actions */}
                  <td>
                    <div className="action-btns">
                      <button
                        className="btn-edit"
                        onClick={() => onEdit(s)}
                        disabled={saving}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => onDelete(s)}
                        disabled={saving}
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      {!loading && (
        <div className="table-footer">
          <span className="table-footer__count">
            Showing <strong>{displayed.length}</strong> of{" "}
            <strong>{totalCount}</strong> students
          </span>
          <span className="table-footer__hint">
            💡 Click column headers to sort
          </span>
        </div>
      )}
    </div>
  );
}