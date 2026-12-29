export default function StatCard({
  label,
  value,
  sublabel,
  icon: Icon,
  tone = 'green',
}) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span className="stat-card-label">{label}</span>
        {Icon && (
          <div className={`stat-card-icon stat-card-icon--${tone}`} aria-hidden="true">
            <Icon size={20} strokeWidth={2.1} />
          </div>
        )}
      </div>
      <div className="stat-card-value">{value}</div>
      {sublabel && <p className="stat-card-sub">{sublabel}</p>}
    </article>
  );
}
