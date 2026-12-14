function EmptyState({ icon: Icon, title, description, children }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-lg border border-dashed border-ink/30 p-8">
      {Icon && <Icon size={24} aria-hidden="true" />}
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="max-w-md text-ink-muted">{description}</p>
      {children}
    </div>
  );
}

export default EmptyState;