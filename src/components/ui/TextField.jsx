import { useId } from 'react';

function TextField({
  label,
  error,
  multiline = false,
  maxLength,
  className = '',
  ...props
}) {
  const id = useId();
  const Control = multiline ? 'textarea' : 'input';
  const limit = multiline ? maxLength : (maxLength ?? 200);

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <Control
        id={id}
        maxLength={limit}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-md border bg-surface px-3 py-2.5 text-sm placeholder:text-ink-muted ${
          error ? 'border-danger' : 'border-ink/50 hover:border-ink'
        } ${multiline ? 'min-h-24 resize-y' : ''}`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export default TextField;