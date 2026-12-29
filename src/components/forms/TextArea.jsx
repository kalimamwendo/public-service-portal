export default function TextArea({
  id,
  label,
  error,
  hint,
  required,
  rows = 5,
  className = '',
  ...props
}) {
  return (
    <div className={`form-field ${className}`}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
          {required && <span className="form-req" aria-hidden="true"> *</span>}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        className={`form-control form-textarea${error ? ' form-control--error' : ''}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-err`} className="form-error" role="alert">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={`${id}-hint`} className="form-hint">
          {hint}
        </p>
      )}
    </div>
  );
}
