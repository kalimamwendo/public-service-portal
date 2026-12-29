export default function PageHeader({ title, subtitle, badge, actions }) {
  return (
    <div className="dash-page-header">
      <div className="dash-page-header-copy">
        <div className="dash-page-title-row">
          <h1 className="dash-page-title">{title}</h1>
          {badge && <span className="demo-pill">{badge}</span>}
        </div>
        {subtitle && <p className="dash-page-subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="dash-page-actions">{actions}</div>}
    </div>
  );
}
