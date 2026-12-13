import { useId } from 'react';

export default function Field({ label, error, as = 'input', ...props }) {
  const id = useId();
  const Control = as;
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <Control id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
      {error && <span className="field-error" id={`${id}-error`} role="alert">{error}</span>}
    </div>
  );
}
