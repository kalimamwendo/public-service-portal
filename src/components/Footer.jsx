import Logo from './Logo.jsx';

const FOOTER_LINKS = [
  { label: 'About', href: '#benefits' },
  { label: 'FAQs', href: '#how-it-works' },
  {
    label: 'Privacy Policy',
    actionTitle: 'Privacy Policy',
    actionMessage:
      'The official Privacy Policy document will be published before public launch.',
  },
  {
    label: 'Terms of Use',
    actionTitle: 'Terms of Use',
    actionMessage:
      'The official Terms of Use document will be published before public launch.',
  },
  {
    label: 'Contact Us',
    actionTitle: 'Contact Us',
    actionMessage:
      'Official contact channels will be added once confirmed for public launch.',
  },
];

export default function Footer({ onAction }) {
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
                {link.href ? (
                  <a href={link.href} className="footer-link">
                    {link.label}
                  </a>
                ) : (
                  <button
                    type="button"
                    className="footer-link footer-link-btn"
                    onClick={() =>
                      onAction?.(link.actionTitle, link.actionMessage)
                    }
                  >
                    {link.label}
                  </button>
                )}
              </span>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; 2026 Malawi Public Service Complaint Portal. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
