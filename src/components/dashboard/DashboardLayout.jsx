import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Bell,
  LogOut,
  ChevronDown,
  User as UserIcon,
  Settings,
} from 'lucide-react';
import Logo from '../Logo.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function DashboardLayout({
  brandSubtitle = 'Citizen Portal',
  menuItems = [],
  pageTitle,
  children,
  notificationsPath = '/dashboard/notifications',
  profilePath = '/dashboard/profile',
  settingsPath = '/dashboard/settings',
  searchPlaceholder = 'Search reports...',
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const { user, logout, isAdmin } = useAuth();
  const { unreadCount } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth > 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', closeOnResize);
    return () => window.removeEventListener('resize', closeOnResize);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (isAdmin) {
      navigate(`/admin/reports?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate(`/dashboard/my-reports?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const initials = (user?.name || 'User')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className={`dash-shell${collapsed ? ' dash-shell--collapsed' : ''}`}>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="dash-backdrop"
          role="presentation"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Persistent Left Sidebar */}
      <aside
        className={`dash-sidebar${mobileOpen ? ' dash-sidebar--mobile-open' : ''}`}
        aria-label={`${brandSubtitle} navigation`}
      >
        <div className="dash-sidebar-head">
          <Link
            to={isAdmin ? '/admin/dashboard' : '/dashboard'}
            className="dash-brand"
            onClick={() => setMobileOpen(false)}
          >
            <Logo variant="light" size={36} />
            {!collapsed && (
              <div className="dash-brand-copy">
                <span className="dash-brand-title">MPSCP Portal</span>
                <span className="dash-brand-sub">{brandSubtitle}</span>
              </div>
            )}
          </Link>
          <button
            type="button"
            className="dash-mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="dash-nav">
          <ul>
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      `dash-nav-item${isActive ? ' dash-nav-item--active' : ''}`
                    }
                    onClick={() => setMobileOpen(false)}
                  >
                    <Icon size={19} strokeWidth={2} aria-hidden="true" />
                    {!collapsed && <span className="dash-nav-label">{item.label}</span>}
                    {!collapsed && item.badge > 0 && (
                      <span className="dash-nav-badge">{item.badge}</span>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="dash-sidebar-foot">
          <button
            type="button"
            className="dash-nav-item dash-logout-btn"
            onClick={handleLogout}
            title={collapsed ? 'Logout' : undefined}
          >
            <LogOut size={19} strokeWidth={2} aria-hidden="true" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="dash-main">
        <header className="dash-topbar">
          <div className="dash-topbar-left">
            <button
              type="button"
              className="dash-icon-btn dash-mobile-trigger"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </button>
            <button
              type="button"
              className="dash-icon-btn dash-collapse-trigger"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              onClick={() => setCollapsed((c) => !c)}
            >
              {collapsed ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}
            </button>
            <div className="dash-breadcrumb">
              <span className="dash-breadcrumb-root">{brandSubtitle}</span>
              {pageTitle && (
                <>
                  <span className="dash-breadcrumb-sep">/</span>
                  <span className="dash-breadcrumb-current">{pageTitle}</span>
                </>
              )}
            </div>
          </div>

          <div className="dash-topbar-right">
            <form className="dash-search" onSubmit={handleSearchSubmit}>
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
              />
            </form>

            <Link
              to={notificationsPath}
              className="dash-icon-btn dash-bell-btn"
              aria-label={`Notifications (${unreadCount} unread)`}
            >
              <Bell size={19} />
              {unreadCount > 0 && (
                <span className="dash-bell-dot">{unreadCount}</span>
              )}
            </Link>

            <div className="dash-profile-wrap">
              <button
                type="button"
                className="dash-profile-trigger"
                aria-expanded={profileMenuOpen}
                onClick={() => setProfileMenuOpen((o) => !o)}
              >
                <span className="dash-avatar" aria-hidden="true" style={{ overflow: 'hidden' }}>
                  {user?.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt=""
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    initials
                  )}
                </span>
                <span className="dash-profile-name">
                  {user?.name || (isAdmin ? 'Administrator' : 'Citizen')}
                </span>
                <ChevronDown size={15} aria-hidden="true" />
              </button>

              {profileMenuOpen && (
                <div
                  className="dash-profile-menu"
                  onMouseLeave={() => setProfileMenuOpen(false)}
                >
                  <div className="dash-profile-menu-head">
                    <strong>{user?.name}</strong>
                    <span>{user?.email}</span>
                  </div>
                  {!isAdmin && (
                    <Link
                      to={profilePath}
                      className="dash-profile-menu-item"
                      onClick={() => setProfileMenuOpen(false)}
                    >
                      <UserIcon size={15} /> My Profile
                    </Link>
                  )}
                  <Link
                    to={settingsPath}
                    className="dash-profile-menu-item"
                    onClick={() => setProfileMenuOpen(false)}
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

        <main className="dash-content">{children}</main>
      </div>
    </div>
  );
}
