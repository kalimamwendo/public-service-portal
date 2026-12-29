import { Link } from 'react-router-dom';
import { Bell, CheckCheck, Circle } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function Notifications() {
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp();

  return (
    <div className="dash-page">
      <PageHeader
        title="Notifications"
        subtitle={`${unreadCount} unread update${unreadCount === 1 ? '' : 's'} in your portal inbox.`}
        badge="Sample Alerts"
        actions={
          unreadCount > 0 && (
            <button
              type="button"
              className="btn btn-outline-green btn-nav"
              onClick={markAllNotificationsRead}
            >
              <CheckCheck size={16} aria-hidden="true" />
              <span>Mark All as Read</span>
            </button>
          )
        }
      />

      <section className="surface-card notif-card">
        <ul className="notif-list">
          {notifications.map((n) => (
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
                        fill="#087A3D"
                        stroke="#087A3D"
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
                  {n.reportId && (
                    <Link
                      to={`/dashboard/track-referrals?ref=${n.reportId}`}
                      className="table-link"
                    >
                      View {n.reportId}
                    </Link>
                  )}
                  {!n.read && (
                    <button
                      type="button"
                      className="btn-link-inline"
                      onClick={() => markNotificationRead(n.id)}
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
