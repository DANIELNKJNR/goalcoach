import { useId } from 'react';

function SelectField({ label, className = '', children, ...props }) {
  const id = useId();

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <select
        id={id}
        className="w-full rounded-md border border-ink/50 bg-surface px-3 py-2.5 text-sm hover:border-ink"
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

export default SelectField;