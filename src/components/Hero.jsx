import { useNavigate } from 'react-router-dom';
import { Megaphone, ArrowRight, Search } from 'lucide-react';
import heroBg from '../assets/malawi-hero.jpg';
import { useAuth } from '../context/AuthContext.jsx';

export default function Hero() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleReportClick = () => {
    if (isAuthenticated) {
      navigate('/dashboard/report');
    } else {
      navigate('/login', {
        state: {
          from: '/dashboard/report',
          reason: 'Please sign in or create an account to submit a report.',
        },
      });
    }
  };

  const handleTrackClick = () => {
    if (isAuthenticated) {
      navigate('/dashboard/track-referrals');
    } else {
      navigate('/login', {
        state: {
          from: '/dashboard/track-referrals',
          reason: 'Please sign in to view and track your referrals.',
        },
      });
    }
  };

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
              onClick={handleReportClick}
            >
              <Megaphone size={20} strokeWidth={2.1} aria-hidden="true" />
              <span>Report a Problem</span>
              <ArrowRight size={19} strokeWidth={2.2} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="btn btn-outline-green btn-hero"
              onClick={handleTrackClick}
            >
              <Search size={19} strokeWidth={2.3} aria-hidden="true" />
              <span>Track Your Report</span>
            </button>
          </div>
        </div>
      </div>

      <div className="hero-ribbon" aria-hidden="true">
        <span>
          A more accountable
          <br />
          and responsive Malawi
        </span>
      </div>

      <div className="hero-curve" aria-hidden="true">
        <svg
          viewBox="0 0 1440 58"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 44C360 22 920 14 1440 0V58H0V44Z" fill="#087A3D" />
          <path d="M0 50C380 28 960 20 1440 8V58H0V50Z" fill="#F7FAF8" />
        </svg>
      </div>
    </section>
  );
}
