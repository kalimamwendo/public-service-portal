import { Link } from 'react-router-dom';
import { Bell, CheckCheck, Circle } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import { useOrg } from '../../context/OrgContext.jsx';

export default function OrgNotifications() {
  const {
    orgNotifications,
    unreadOrgCount,
    markOrgNotifRead,
    markAllOrgNotifsRead,
  } = useOrg();

  return (
    <div className="dash-page">
      <PageHeader
        title="Notifications"
        subtitle={`${unreadOrgCount} unread alert${unreadOrgCount === 1 ? '' : 's'} for your organisation team.`}
        badge="Sample Alerts"
        actions={
          unreadOrgCount > 0 && (
            <button
              type="button"
              className="btn btn-outline-green btn-nav"
              onClick={markAllOrgNotifsRead}
            >
              <CheckCheck size={16} aria-hidden="true" />
              <span>Mark All as Read</span>
            </button>
          )
        }
      />

      <section className="surface-card notif-card">
        <ul className="notif-list">
          {orgNotifications.map((n) => (
            <li
              key={n.id}
              className={`notif-item${!n.read ? ' notif-item--unread' : ''}`}
            >
              <div className="notif-icon" aria-hidden="true">
                <Bell size={18} />
              </div>
              <div className="notif-body">
                <div className="notif-head">
                  <strong>
                    {!n.read && (
                      <Circle
                        size={8}
                        fill="#dc2626"
                        stroke="#dc2626"
                        className="notif-dot"
                        aria-hidden="true"
                      />
                    )}
                    {n.title}
                  </strong>
                  <span className="notif-date">{n.date}</span>
                </div>
                <p>{n.message}</p>
                <div className="notif-actions">
                  {n.complaintId && (
                    <Link
                      to={`/org/reports/${n.complaintId}`}
                      className="table-link"
                    >
                      Open {n.complaintId}
                    </Link>
                  )}
                  {!n.read && (
                    <button
                      type="button"
                      className="btn-link-inline"
                      onClick={() => markOrgNotifRead(n.id)}
                    >
                      Mark as read
                    </button>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
