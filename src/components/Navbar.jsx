import { useState, useEffect } from 'react';
import {
  Home,
  Info,
  HelpCircle,
  ArrowLeftRight,
  Mail,
  User,
  UserPlus,
  Menu,
  X,
} from 'lucide-react';
import Logo from './Logo.jsx';

const NAV_LINKS = [
  { id: 'home', label: 'Home', icon: Home, href: '#home' },
  { id: 'about', label: 'About', icon: Info, href: '#benefits' },
  { id: 'faqs', label: 'FAQs', icon: HelpCircle, href: '#how-it-works' },
  {
    id: 'track',
    label: 'Track Report',
    icon: ArrowLeftRight,
    actionTitle: 'Track Report',
    actionMessage:
      'Report tracking will be available once the referral lookup service is implemented in the next phase.',
  },
  { id: 'contact', label: 'Contact', icon: Mail, href: '#footer' },
];

export default function Navbar({ onAction }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = (event, item) => {
    setMenuOpen(false);
    if (item.href) {
      setActiveId(item.id);
      return;
    }
    event.preventDefault();
    onAction?.(item.actionTitle, item.actionMessage);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#home"
          className="brand"
          onClick={() => {
            setActiveId('home');
            setMenuOpen(false);
          }}
        >
          <Logo size={42} />
          <span className="brand-text">
            Malawi Public Service
            <br />
            Complaint Portal
          </span>
        </a>

        <span className="navbar-divider" aria-hidden="true" />

        <nav className="nav-desktop" aria-label="Primary navigation">
          <ul className="nav-list">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href || '#'}
                    className={`nav-link${isActive ? ' nav-link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => handleNavClick(event, item)}
                  >
                    <Icon size={16} strokeWidth={2.2} aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-outline-dark btn-nav"
            onClick={() =>
              onAction?.(
                'Login',
                'Citizen login is planned for a future phase and is not included in this landing page preview.'
              )
            }
          >
            <User size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>Login</span>
          </button>
          <button
            type="button"
            className="btn btn-primary btn-nav"
            onClick={() =>
              onAction?.(
                'Sign Up',
                'Account registration is planned for a future phase and is not included in this landing page preview.'
              )
            }
          >
            <UserPlus size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>Sign Up</span>
          </button>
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
              {NAV_LINKS.map((item) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href || '#'}
                      className={`mobile-nav-link${
                        isActive ? ' mobile-nav-link--active' : ''
                      }`}
                      onClick={(event) => handleNavClick(event, item)}
                    >
                      <Icon size={18} strokeWidth={2.1} aria-hidden="true" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mobile-nav-actions">
              <button
                type="button"
                className="btn btn-outline-dark btn-block"
                onClick={() => {
                  setMenuOpen(false);
                  onAction?.(
                    'Login',
                    'Citizen login is planned for a future phase and is not included in this landing page preview.'
                  );
                }}
              >
                <User size={16} strokeWidth={2.2} aria-hidden="true" />
                <span>Login</span>
              </button>
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={() => {
                  setMenuOpen(false);
                  onAction?.(
                    'Sign Up',
                    'Account registration is planned for a future phase and is not included in this landing page preview.'
                  );
                }}
              >
                <UserPlus size={16} strokeWidth={2.2} aria-hidden="true" />
                <span>Sign Up</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
