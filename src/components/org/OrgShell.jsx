import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Home,
  FileText,
  Clock,
  PlayCircle,
  MessageSquare,
  CheckCircle2,
  Bell,
  Landmark,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  BadgeCheck,
  ChevronDown,
  Scale,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useOrg } from '../../context/OrgContext.jsx';

export default function OrgShell({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { user, logout } = useAuth();
  const { orgProfile, unreadOrgCount } = useOrg();
  const navigate = useNavigate();

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const primaryLinks = [
    { to: '/org/dashboard', label: 'Dashboard', icon: Home, end: true },
    { to: '/org/reports', label: 'Received Reports', icon: FileText, end: true },
    { to: '/org/pending', label: 'Pending Review', icon: Clock },
    { to: '/org/in-progress', label: 'In Progress', icon: PlayCircle },
    { to: '/org/respond', label: 'Respond to Citizens', icon: MessageSquare },
    { to: '/org/resolved', label: 'Resolved Reports', icon: CheckCircle2 },
  ];

  const secondaryLinks = [
    {
      to: '/org/notifications',
      label: 'Notifications',
      icon: Bell,
      badge: unreadOrgCount,
    },
    { to: '/org/profile', label: 'Organisation Profile', icon: Landmark },
    { to: '/org/staff', label: 'Staff Management', icon: Users },
    { to: '/org/settings', label: 'Settings', icon: Settings },
  ];

  const handleToggleSidebar = () => {
    if (window.innerWidth <= 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setCollapsed((prev) => !prev);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const displayName = user?.name || 'John Chirwa';
  const initials = displayName
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className={`org-shell${collapsed ? ' org-shell--collapsed' : ''}`}>
      {mobileOpen && (
        <div
          className="dash-backdrop"
          role="presentation"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Dark-Green Left Sidebar matching reference */}
      <aside
        className={`org-sidebar${mobileOpen ? ' org-sidebar--mobile-open' : ''}`}
        aria-label="Organisation Portal navigation"
      >
        <div className="org-sidebar-brand">
          <button
            type="button"
            className="org-mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>

          <Link
            to="/org/dashboard"
            className="org-brand-link"
            onClick={() => setMobileOpen(false)}
          >
            <div className="org-brand-shield" aria-hidden="true">
              <Scale size={28} strokeWidth={2.2} />
            </div>
            {!collapsed && (
              <span className="org-brand-text">
                Malawi Public
                <br />
                Service Complaint
                <br />
                Portal
              </span>
            )}
          </Link>
        </div>

        <nav className="org-nav-scroll">
          <ul className="org-nav-list">
            {primaryLinks.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      `org-nav-item${isActive ? ' org-nav-item--active' : ''}`
                    }
                    onClick={() => setMobileOpen(false)}
                  >
                    <Icon size={19} strokeWidth={2} aria-hidden="true" />
                    {!collapsed && <span>{item.label}</span>}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          <div className="org-nav-divider" aria-hidden="true" />

          <ul className="org-nav-list">
            {secondaryLinks.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      `org-nav-item${isActive ? ' org-nav-item--active' : ''}`
                    }
                    onClick={() => setMobileOpen(false)}
                  >
                    <Icon size={19} strokeWidth={2} aria-hidden="true" />
                    {!collapsed && (
                      <>
                        <span className="org-nav-label">{item.label}</span>
                        {item.badge > 0 && (
                          <span className="org-badge-red">{item.badge}</span>
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                className="org-nav-item org-logout-btn"
                onClick={handleLogout}
                title={collapsed ? 'Logout' : undefined}
              >
                <LogOut size={19} strokeWidth={2} aria-hidden="true" />
                {!collapsed && <span>Logout</span>}
              </button>
            </li>
          </ul>
        </nav>

        {/* Subtle decorative green wave at bottom of sidebar */}
        <div className="org-sidebar-wave" aria-hidden="true">
          <svg viewBox="0 0 260 64" preserveAspectRatio="none">
            <path
              d="M0 36C65 10 130 56 260 22V64H0V36Z"
              fill="rgba(22, 163, 74, 0.35)"
            />
            <path
              d="M0 48C85 26 170 60 260 36V64H0V48Z"
              fill="rgba(8, 122, 61, 0.55)"
            />
          </svg>
        </div>
      </aside>

      {/* Main Column */}
      <div className="org-main">
        {/* White Top Navigation Bar */}
        <header className="org-topbar">
          <div className="org-topbar-left">
            <button
              type="button"
              className="org-hamburger-btn"
              onClick={handleToggleSidebar}
              aria-label="Toggle sidebar"
            >
              <Menu size={22} />
            </button>
            <span className="org-topbar-sep" aria-hidden="true" />
            <div className="org-topbar-title-wrap">
              <span className="org-topbar-title">
                {user?.portalTitle ||
                  orgProfile?.portalTitle ||
                  'ACB - Organisation Portal'}
              </span>
              {orgProfile?.verified && (
                <BadgeCheck
                  size={20}
                  className="org-verified-icon"
                  aria-label="Verified Organisation Portal"
                />
              )}
            </div>
          </div>

          <div className="org-topbar-right">
            <Link
              to="/org/notifications"
              className="org-bell-link"
              aria-label={`Notifications (${unreadOrgCount} unread)`}
            >
              <Bell size={21} strokeWidth={2} />
              {unreadOrgCount > 0 && (
                <span className="org-bell-count">{unreadOrgCount}</span>
              )}
            </Link>

            <div className="dash-profile-wrap">
              <button
                type="button"
                className="org-profile-btn"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
              >
                <span className="org-avatar">{initials}</span>
                <span className="org-profile-name">{displayName}</span>
                <ChevronDown size={15} aria-hidden="true" />
              </button>

              {menuOpen && (
                <div
                  className="dash-profile-menu"
                  onMouseLeave={() => setMenuOpen(false)}
                >
                  <div className="dash-profile-menu-head">
                    <strong>{displayName}</strong>
                    <span>{user?.email || 'org@demo.portal.mw'}</span>
                  </div>
                  <Link
                    to="/org/profile"
                    className="dash-profile-menu-item"
                    onClick={() => setMenuOpen(false)}
                  >
                    <Landmark size={15} /> Organisation Profile
                  </Link>
                  <Link
                    to="/org/settings"
                    className="dash-profile-menu-item"
                    onClick={() => setMenuOpen(false)}
                  >
                    <Settings size={15} /> Settings
                  </Link>
                  <button
                    type="button"
                    className="dash-profile-menu-item dash-profile-menu-item--danger"
                    onClick={handleLogout}
                  >
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="org-content">{children}</main>
      </div>
    </div>
  );
}
