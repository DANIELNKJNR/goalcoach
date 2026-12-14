const tones = {
  default: 'border-line bg-surface',
  ai: 'border-ai-line bg-ai',
  sunken: 'border-transparent bg-surface-sunken',
};

function Card({ tone = 'default', className = '', children, ...props }) {
  return (
    <div
      className={`rounded-lg border p-5 shadow-card ${tones[tone]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;