import { useState } from "react";
import { validate, calcAge } from "../utils";
import { DEPARTMENTS }        from "../data/students";
import "./StudentForm.css";

const EMPTY_FORM = { name: "", email: "", phone: "", dob: "", department: "" };

export default function StudentForm({ initial, onSave, onClose, loading }) {
  const [form, setForm] = useState(initial || EMPTY_FORM);
  const [errs, setErrs] = useState({});

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrs((prev) => ({ ...prev, [key]: "" }));
  };

  const handleSubmit = () => {
    const errors = validate(form);
    if (Object.keys(errors).length) {
      setErrs(errors);
      return;
    }
    onSave(form);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div>
      <div className="student-form__grid">

        {/* Full Name — spans both columns */}
        <div className="student-form__full">
          <FormField label="Full Name" error={errs.name}>
            <input
              className={`form-input ${errs.name ? "has-error" : ""}`}
              type="text"
              value={form.name}
              onChange={(e) => setField("name", e.target.value)}
              placeholder="e.g. Arjun Mehta"
            />
          </FormField>
        </div>

        {/* Email */}
        <FormField label="Email Address" error={errs.email}>
          <input
            className={`form-input ${errs.email ? "has-error" : ""}`}
            type="email"
            value={form.email}
            onChange={(e) => setField("email", e.target.value)}
            placeholder="name@uni.edu"
          />
        </FormField>

        {/* Phone */}
        <FormField label="Phone Number" error={errs.phone}>
          <input
            className={`form-input ${errs.phone ? "has-error" : ""}`}
            type="tel"
            value={form.phone}
            onChange={(e) => setField("phone", e.target.value)}
            placeholder="10-digit number"
          />
        </FormField>

        {/* DOB */}
        <FormField label="Date of Birth" error={errs.dob}>
          <input
            className={`form-input ${errs.dob ? "has-error" : ""}`}
            type="date"
            value={form.dob}
            max={today}
            onChange={(e) => setField("dob", e.target.value)}
          />
        </FormField>

        {/* Dept or Age preview, side by side */}
        <FormField label="Department" error={errs.department}>
          <select
            className={`form-select ${errs.department ? "has-error" : ""}`}
            value={form.department}
            onChange={(e) => setField("department", e.target.value)}
          >
            <option value="">Select…</option>
            {DEPARTMENTS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </FormField>

        {/* Age preview — only if DOB selected */}
        {form.dob && (
          <div className="age-preview">
            <div className="age-preview__card">
              <div className="age-preview__label">Auto-Calculated Age</div>
              <div className="age-preview__number">{calcAge(form.dob)}</div>
              <div className="age-preview__unit">years</div>
            </div>
          </div>
        )}

      </div>

      {/* Actions */}
      <div className="form-actions">
        <button className="btn-cancel" onClick={onClose}>
          Cancel
        </button>
        <button className="btn-save" onClick={handleSubmit} disabled={loading}>
          {loading ? "Saving…" : "Save Student"}
        </button>
      </div>
    </div>
  );
}

/* ── Helper sub-component ── */
function FormField({ label, error, children }) {
  return (
    <div className="form-field">
      <label className="form-label">{label}</label>
      {children}
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}