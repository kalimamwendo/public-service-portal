export default function InputField({
  id,
  label,
  error,
  hint,
  required,
  rightSlot,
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
      <div className="form-input-wrap">
        <input
          id={id}
          className={`form-control${error ? ' form-control--error' : ''}${
            rightSlot ? ' form-control--has-right' : ''
          }`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
          {...props}
        />
        {rightSlot && <div className="form-input-right">{rightSlot}</div>}
      </div>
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
