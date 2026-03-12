import Modal from "./Modal";
import "./DeleteDialog.css";

export default function DeleteDialog({ student, onConfirm, onClose }) {
  return (
    <Modal title="Delete Student" onClose={onClose}>

      <div className="delete-dialog__body">
        <div className="delete-dialog__icon">🗑️</div>
        <p className="delete-dialog__message">
          Are you sure you want to delete{" "}
          <strong>{student.name}</strong>?
        </p>
        <p className="delete-dialog__warning">
          This action cannot be undone.
        </p>
      </div>

      <div className="delete-dialog__actions">
        <button className="btn-delete-cancel" onClick={onClose}>
          Cancel
        </button>
        <button className="btn-delete-confirm" onClick={onConfirm}>
          Delete
        </button>
      </div>

    </Modal>
  );
}