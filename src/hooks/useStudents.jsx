import { useState, useEffect, useMemo, useCallback } from "react";
import studentApi from "../Api/studentApi";
import { calcAge } from "../utils";


export function useStudents() {
  const [students,   setStudents]   = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [saving,     setSaving]     = useState(false);
  const [apiError,   setApiError]   = useState(null);   // last error message | null

  // ── Filter / sort state ───────────────────────────────────────────────────
  const [search,     setSearch]     = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [sortCfg,    setSortCfg]    = useState({ key: "name", dir: "asc" });

  // ── Helpers ───────────────────────────────────────────────────────────────
  const clearError = () => setApiError(null);

  /** Unwrap the ApiResponse wrapper: { success, message, data } → data */
  const unwrap = (response) => response.data?.data ?? response.data;

  // ── Fetch all (re-runs when search or deptFilter changes) ─────────────────
  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setApiError(null);
    try {
      const res  = await studentApi.getAllStudents(search, deptFilter);
      setStudents(unwrap(res) ?? []);
    } catch (err) {
      setApiError(err.message);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  }, [search, deptFilter]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // ── Client-side sort on the data the API returned ─────────────────────────
  const displayed = useMemo(() => {
    const rows = [...students];
    rows.sort((a, b) => {
      let va = sortCfg.key === "age" ? calcAge(a.dob) : a[sortCfg.key];
      let vb = sortCfg.key === "age" ? calcAge(b.dob) : b[sortCfg.key];
      if (va == null) va = "";
      if (vb == null) vb = "";
      if (va < vb) return sortCfg.dir === "asc" ? -1 : 1;
      if (va > vb) return sortCfg.dir === "asc" ?  1 : -1;
      return 0;
    });
    return rows;
  }, [students, sortCfg]);

  const toggleSort = (key) =>
    setSortCfg((prev) => ({
      key,
      dir: prev.key === key && prev.dir === "asc" ? "desc" : "asc",
    }));

  // ── CREATE ────────────────────────────────────────────────────────────────
  const addStudent = async (form, onSuccess, onError) => {
    setSaving(true);
    setApiError(null);
    try {
      const res     = await studentApi.createStudent(form);
      const created = unwrap(res);
      setStudents((prev) => [...prev, created]);
      onSuccess?.();
    } catch (err) {
      setApiError(err.message);
      onError?.(err.message);
    } finally {
      setSaving(false);
    }
  };

  // ── UPDATE ────────────────────────────────────────────────────────────────
  const editStudent = async (id, form, onSuccess, onError) => {
    setSaving(true);
    setApiError(null);
    try {
      const res     = await studentApi.updateStudent(id, form);
      const updated = unwrap(res);
      setStudents((prev) =>
        prev.map((s) => (s.id === id ? updated : s))
      );
      onSuccess?.();
    } catch (err) {
      setApiError(err.message);
      onError?.(err.message);
    } finally {
      setSaving(false);
    }
  };

  // ── DELETE ────────────────────────────────────────────────────────────────
  const deleteStudent = async (id, onSuccess, onError) => {
    setSaving(true);
    setApiError(null);
    try {
      await studentApi.deleteStudent(id);
      setStudents((prev) => prev.filter((s) => s.id !== id));
      onSuccess?.();
    } catch (err) {
      setApiError(err.message);
      onError?.(err.message);
    } finally {
      setSaving(false);
    }
  };

  // ── Refresh helper ────────────────────────────────────────────────────────
  const refreshStudents = () => fetchStudents();

  return {
    students,
    displayed,
    loading,
    saving,
    apiError,
    clearError,
    search,       setSearch,
    deptFilter,   setDeptFilter,
    sortCfg,      toggleSort,
    addStudent,
    editStudent,
    deleteStudent,
    refreshStudents,
  };
}