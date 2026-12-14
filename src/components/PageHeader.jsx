const eyebrowStyles = {
  default: 'text-ink-muted',
  ai: 'rounded-sm bg-ai px-2 py-1 text-ink',
};

function PageHeader({
  title,
  subtitle,
  eyebrow,
  eyebrowTone = 'default',
  action,
}) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p
            className={`mb-3 inline-block text-xs font-semibold uppercase tracking-widest ${eyebrowStyles[eyebrowTone]}`}
          >
            {eyebrow}
          </p>
        )}
        <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          {title}
        </h2>
        {subtitle && <p className="mt-2 max-w-xl text-ink-muted">{subtitle}</p>}
      </div>
      {action}
    </header>
  );
}

export default PageHeader;