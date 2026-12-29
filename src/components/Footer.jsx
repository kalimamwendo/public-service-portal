import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';

const FOOTER_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Privacy Policy', to: '/about#privacy' },
  { label: 'Terms of Use', to: '/about#terms' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-block">
            <div className="footer-brand">
              <Logo variant="light" size={44} />
              <span className="footer-brand-name">
                Malawi Public Service
                <br />
                Complaint Portal
              </span>
            </div>
            <p className="footer-description">
              A citizen-focused platform helping people in Malawi report public
              service challenges and find the appropriate institution for
              assistance.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {FOOTER_LINKS.map((link, index) => (
              <span key={link.label} className="footer-link-wrap">
                {index > 0 && (
                  <span className="footer-sep" aria-hidden="true">
                    |
                  </span>
                )}
                <Link to={link.to} className="footer-link">
                  {link.label}
                </Link>
              </span>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; 2026 Malawi Public Service Complaint Portal. All rights
            reserved. Prototype demonstration interface — no live government
            integration connected.
          </p>
        </div>
      </div>
    </footer>
  );
}
