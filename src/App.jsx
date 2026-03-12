import "./global.css";

import { useState }        from "react";
import { useStudents }     from "./hooks/useStudents";
import { useToast }        from "./hooks/useToast";
import Header        from "./components/Header";
import StatsCards    from "./components/StatsCards";
import Toolbar       from "./components/Toolbar";
import StudentTable  from "./components/StudentTable";
import Modal         from "./components/Modal";
import StudentForm   from "./components/StudentForm";
import DeleteDialog  from "./components/DeleteDialog";
import Toast         from "./components/Toast";

export default function App() {

  const {
    students, displayed,
    loading, saving,
    search,     setSearch,
    deptFilter, setDeptFilter,
    sortCfg,    toggleSort,
    addStudent, editStudent, deleteStudent,
  } = useStudents();


  const [modal,  setModal]  = useState(null);
  const [active, setActive] = useState(null);

  const { toast, showToast } = useToast();


  const openAdd    = ()  => setModal("add");
  const openEdit   = (s) => { setActive(s); setModal("edit"); };
  const openDelete = (s) => { setActive(s); setModal("delete"); };
  const closeModal = ()  => { setModal(null); setActive(null); };

  const handleAdd = (form) => {
    addStudent(form, () => {
      closeModal();
      showToast("Student added successfully!");
    });
  };

  const handleEdit = (form) => {
    editStudent(active.id, form, () => {
      closeModal();
      showToast("Student updated successfully!");
    });
  };

  const handleDelete = () => {
    deleteStudent(active.id, () => {
      closeModal();
      showToast("Student deleted.", "error");
    });
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="app">

      <Header studentCount={students.length} />

      <main className="app__main">

        {/* Title + Add button */}
        <div className="page-title-row">
          <div>
            <h1 className="page-title">Students Directory</h1>
            <p className="page-subtitle">
              Manage enrolled students — add, edit, or remove records
            </p>
          </div>
          <button className="btn-add-student" onClick={openAdd}>
            <span style={{ fontSize: 18 }}>＋</span> Add Student
          </button>
        </div>

        {/* Summary stats */}
        <StatsCards
          students={students}
          displayedCount={displayed.length}
        />

        {/* Search / filter / export toolbar */}
        <Toolbar
          search={search}       setSearch={setSearch}
          deptFilter={deptFilter} setDeptFilter={setDeptFilter}
          displayedRows={displayed}
        />

        {/* Data table */}
        <StudentTable
          displayed={displayed}
          totalCount={students.length}
          loading={loading}
          sortCfg={sortCfg}
          toggleSort={toggleSort}
          onEdit={openEdit}
          onDelete={openDelete}
        />

      </main>

      {/* ── Add Modal ── */}
      {modal === "add" && (
        <Modal title="Add New Student" onClose={closeModal}>
          <StudentForm
            onSave={handleAdd}
            onClose={closeModal}
            loading={saving}
          />
        </Modal>
      )}

      {/* ── Edit Modal ── */}
      {modal === "edit" && active && (
        <Modal title="Edit Student" onClose={closeModal}>
          <StudentForm
            initial={active}
            onSave={handleEdit}
            onClose={closeModal}
            loading={saving}
          />
        </Modal>
      )}

      {/* ── Delete Confirmation ── */}
      {modal === "delete" && active && (
        <DeleteDialog
          student={active}
          onConfirm={handleDelete}
          onClose={closeModal}
        />
      )}

      {/* ── Toast notification ── */}
      {toast && <Toast message={toast.msg} type={toast.type} />}

    </div>
  );
}