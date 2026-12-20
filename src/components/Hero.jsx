import { Megaphone, ArrowRight, Search } from 'lucide-react';
import heroBg from '../assets/malawi-hero.jpg';

export default function Hero({ onAction }) {
  return (
    <section id="home" className="hero" aria-label="Portal introduction">
      <div
        className="hero-bg"
        style={{ backgroundImage: `url(${heroBg})` }}
        aria-hidden="true"
      />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Speak Up. <span className="hero-title-accent">Get Help.</span>
          </h1>
          <p className="hero-subtitle">
            Report public service problems and let us help you find the right
            institution.
          </p>

          <div className="hero-buttons">
            <button
              type="button"
              className="btn btn-primary btn-hero"
              onClick={() =>
                onAction?.(
                  'Report a Problem',
                  'The complaint submission form is planned for the next development phase. Today’s preview covers the public landing page only.'
                )
              }
            >
              <Megaphone size={20} strokeWidth={2.1} aria-hidden="true" />
              <span>Report a Problem</span>
              <ArrowRight size={19} strokeWidth={2.2} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="btn btn-outline-green btn-hero"
              onClick={() =>
                onAction?.(
                  'Track Your Report',
                  'The report tracking page is planned for a future phase. Once available, you will be able to check referral information here.'
                )
              }
            >
              <Search size={19} strokeWidth={2.3} aria-hidden="true" />
              <span>Track Your Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Right-edge dark green motto banner inspired by reference design */}
      <div className="hero-ribbon" aria-hidden="true">
        <span>
          A more accountable
          <br />
          and responsive Malawi
        </span>
      </div>

      {/* Sweeping green-to-white curved separator */}
      <div className="hero-curve" aria-hidden="true">
        <svg
          viewBox="0 0 1440 58"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 44C360 22 920 14 1440 0V58H0V44Z"
            fill="#087A3D"
          />
          <path
            d="M0 50C380 28 960 20 1440 8V58H0V50Z"
            fill="#F7FAF8"
          />
        </svg>
      </div>
    </section>
  );
}
