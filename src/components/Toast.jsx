import "./Toast.css";

export default function Toast({ message, type = "success" }) {
  if (!message) return null;

  return (
    <div className={`toast toast--${type}`} role="status" aria-live="polite">
      <span className="toast__icon">
        {type === "error" ? "❌" : "✅"}
      </span>
      {message}
    </div>
  );
}