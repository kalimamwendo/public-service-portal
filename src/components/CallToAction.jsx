import { Megaphone, ArrowRight } from 'lucide-react';

export default function CallToAction({ onAction }) {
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
        </div>
      </div>
    </section>
  );
}
