import { useEffect } from "react";
import { X } from "lucide-react";
import "./Modal.css";

export function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="ch-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ch-modal-title"
      onClick={onClose}
    >
      <div className="ch-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ch-modal__header">
          <h2 id="ch-modal-title" className="ch-modal__title">
            {title}
          </h2>
          <button
            type="button"
            className="ch-modal__close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>
        <div className="ch-modal__body">{children}</div>
      </div>
    </div>
  );
}
