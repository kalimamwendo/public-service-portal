import { useEffect } from 'react';
import { Info, X } from 'lucide-react';

export default function PlaceholderNotice({ notice, onClose }) {
  useEffect(() => {
    if (!notice) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [notice, onClose]);

  if (!notice) return null;

  return (
    <div
      className="notice-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="notice-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="notice-title"
        aria-describedby="notice-desc"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="notice-header">
          <div className="notice-icon" aria-hidden="true">
            <Info size={20} strokeWidth={2.2} />
          </div>
          <h3 id="notice-title" className="notice-title">
            {notice.title}
          </h3>
          <button
            type="button"
            className="notice-close"
            onClick={onClose}
            aria-label="Close notice"
          >
            <X size={18} />
          </button>
        </div>
        <p id="notice-desc" className="notice-message">
          {notice.message}
        </p>
        <div className="notice-footer">
          <button type="button" className="btn btn-primary btn-notice" onClick={onClose}>
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
