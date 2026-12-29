import { useRef } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';

function formatBytes(bytes) {
  if (!bytes) return '0 KB';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FileUpload({
  id = 'evidence-upload',
  label = 'Supporting Evidence (Optional)',
  files = [],
  onChange,
  hint = 'Images, PDFs, or documents up to 5 MB each (stored locally as metadata preview only).',
}) {
  const inputRef = useRef(null);

  const handleSelect = (event) => {
    const selected = Array.from(event.target.files || []);
    if (!selected.length) return;
    const mapped = selected.map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random()}`,
      name: file.name,
      size: formatBytes(file.size),
      type: file.type || 'document',
    }));
    onChange([...files, ...mapped]);
    event.target.value = '';
  };

  const handleRemove = (targetName, idx) => {
    onChange(files.filter((_, i) => i !== idx));
  };

  return (
    <div className="form-field">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <div
        className="upload-zone"
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
      >
        <input
          ref={inputRef}
          id={id}
          type="file"
          multiple
          accept="image/*,.pdf,.doc,.docx,.txt"
          className="sr-only"
          onChange={handleSelect}
        />
        <div className="upload-icon" aria-hidden="true">
          <UploadCloud size={26} />
        </div>
        <p className="upload-title">Click to attach supporting files</p>
        <p className="upload-hint">{hint}</p>
      </div>

      {files.length > 0 && (
        <ul className="upload-list">
          {files.map((file, idx) => (
            <li key={file.id || `${file.name}-${idx}`} className="upload-item">
              <FileText size={16} aria-hidden="true" />
              <span className="upload-item-name">{file.name}</span>
              <span className="upload-item-size">{file.size}</span>
              <button
                type="button"
                className="upload-remove"
                onClick={() => handleRemove(file.name, idx)}
                aria-label={`Remove ${file.name}`}
              >
                <X size={15} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
