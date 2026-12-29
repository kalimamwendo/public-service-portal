import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function Toast() {
  const { toast, clearToast } = useApp();
  if (!toast) return null;

  const Icon =
    toast.type === 'warning'
      ? AlertTriangle
      : toast.type === 'info'
      ? Info
      : CheckCircle2;

  return (
    <div className={`app-toast app-toast--${toast.type || 'success'}`} role="status">
      <Icon size={18} aria-hidden="true" />
      <span className="app-toast-text">{toast.message}</span>
      <button
        type="button"
        className="app-toast-close"
        onClick={clearToast}
        aria-label="Dismiss notification"
      >
        <X size={15} />
      </button>
    </div>
  );
}
