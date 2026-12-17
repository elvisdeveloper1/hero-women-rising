import Icon from "./Icon";

export default function ToastViewport({ toasts, onDismiss }) {
  return (
    <div className="toast-viewport" aria-live="polite" aria-atomic="false">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.tone}`} role="status">
          <span className="toast-icon" aria-hidden="true">
            <Icon
              name={toast.tone === "error" ? "info" : toast.tone === "info" ? "info" : "check"}
              className="h-4 w-4"
            />
          </span>
          <div className="min-w-0 flex-1">
            {toast.title && <p className="toast-title">{toast.title}</p>}
            {toast.message && <p className="toast-message">{toast.message}</p>}
          </div>
          <button
            type="button"
            className="toast-close"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
          >
            <Icon name="close" className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
