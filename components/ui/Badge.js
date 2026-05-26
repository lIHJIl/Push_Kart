export default function Badge({ text, variant = 'default' }) {
  return (
    <span className={`badge badge-${variant}`} data-badge={text}>
      {text}
    </span>
  );
}
