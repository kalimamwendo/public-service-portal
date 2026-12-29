import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Home,
  Info,
  HelpCircle,
  ArrowLeftRight,
  Mail,
  User,
  UserPlus,
  LayoutDashboard,
  Menu,
  X,
} from 'lucide-react';
import Logo from './Logo.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, isAdmin, isOrg, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { to: '/', label: 'Home', icon: Home, end: true },
    { to: '/about', label: 'About', icon: Info },
    { to: '/faqs', label: 'FAQs', icon: HelpCircle },
    {
      to: isAuthenticated ? '/dashboard/track-referrals' : '/login',
      state: isAuthenticated ? undefined : { from: '/dashboard/track-referrals' },
      label: 'Track Report',
      icon: ArrowLeftRight,
    },
    { to: '/contact', label: 'Contact', icon: Mail },
  ];

  const portalPath = isAdmin
    ? '/admin/dashboard'
    : isOrg
    ? '/org/dashboard'
    : '/dashboard';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <Logo size={42} />
          <span className="brand-text">
            Malawi Public Service
            <br />
            Complaint Portal
          </span>
        </Link>

        <span className="navbar-divider" aria-hidden="true" />

        <nav className="nav-desktop" aria-label="Primary navigation">
          <ul className="nav-list">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    state={item.state}
                    end={item.end}
                    className={({ isActive }) =>
                      `nav-link${isActive && item.label !== 'Track Report' ? ' nav-link--active' : ''}`
                    }
                  >
                    <Icon size={16} strokeWidth={2.2} aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          {isAuthenticated ? (
            <button
              type="button"
              className="btn btn-primary btn-nav"
              onClick={() => navigate(portalPath)}
            >
              <LayoutDashboard size={16} strokeWidth={2.2} aria-hidden="true" />
              <span>
                {isAdmin
                  ? 'Admin Portal'
                  : isOrg
                  ? 'Org Portal'
                  : user?.name?.split(' ')[0] || 'Dashboard'}
              </span>
            </button>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline-dark btn-nav">
                <User size={16} strokeWidth={2.2} aria-hidden="true" />
                <span>Sign In</span>
              </Link>
              <Link to="/register" className="btn btn-primary btn-nav">
                <UserPlus size={16} strokeWidth={2.2} aria-hidden="true" />
                <span>Sign Up</span>
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            <ul className="mobile-nav-list">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <NavLink
                      to={item.to}
                      state={item.state}
                      end={item.end}
                      className={({ isActive }) =>
                        `mobile-nav-link${
                          isActive && item.label !== 'Track Report'
                            ? ' mobile-nav-link--active'
                            : ''
                        }`
                      }
                      onClick={() => setMenuOpen(false)}
                    >
                      <Icon size={18} strokeWidth={2.1} aria-hidden="true" />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
            <div className="mobile-nav-actions">
              {isAuthenticated ? (
                <Link
                  to={portalPath}
                  className="btn btn-primary btn-block"
                  onClick={() => setMenuOpen(false)}
                >
                  <LayoutDashboard size={16} aria-hidden="true" />
                  <span>
                    {isAdmin
                      ? 'Open Admin Portal'
                      : isOrg
                      ? 'Open Org Portal'
                      : 'Open Dashboard'}
                  </span>
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="btn btn-outline-dark btn-block"
                    onClick={() => setMenuOpen(false)}
                  >
                    <User size={16} strokeWidth={2.2} aria-hidden="true" />
                    <span>Sign In</span>
                  </Link>
                  <Link
                    to="/register"
                    className="btn btn-primary btn-block"
                    onClick={() => setMenuOpen(false)}
                  >
                    <UserPlus size={16} strokeWidth={2.2} aria-hidden="true" />
                    <span>Sign Up</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
