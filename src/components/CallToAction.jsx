import { useNavigate } from 'react-router-dom';
import { Megaphone, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function CallToAction() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleReportClick = () => {
    if (isAuthenticated) {
      navigate('/dashboard/report');
    } else {
      navigate('/login', {
        state: {
          from: '/dashboard/report',
          reason: 'Please sign in or register to submit a complaint.',
        },
      });
    }
  };

  return (
    <section
      id="get-started"
      className="cta-section"
      aria-labelledby="cta-heading"
    >
      <div className="container">
        <div className="cta-card">
          <div className="cta-copy">
            <h2 id="cta-heading" className="cta-title">
              Your Voice Matters.
            </h2>
            <p className="cta-subtitle">
              Help improve public services by reporting problems and finding the
              right place to seek assistance.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-cta"
            onClick={handleReportClick}
          >
            <Megaphone size={20} strokeWidth={2.1} aria-hidden="true" />
            <span>Report a Problem</span>
            <ArrowRight size={19} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
