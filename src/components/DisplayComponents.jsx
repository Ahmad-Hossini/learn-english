export function StatCard({ icon, value, label }) {
  return (
    <div className="stat">
      <span className="stat-icon" aria-hidden="true">{icon}</span>
      <b>{value}</b>
      <small>{label}</small>
    </div>
  );
}

export function SectionHeading({ title, action, onAction }) {
  return (
    <div className="heading">
      <h2>{title}</h2>
      {action && <button type="button" onClick={onAction}>{action}</button>}
    </div>
  );
}
