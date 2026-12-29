import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: 'What is the Malawi Public Service Complaint Portal?',
    a: 'It is a citizen-focused web platform designed to help people in Malawi report public service problems and identify the appropriate institution responsible for reviewing their complaint.',
  },
  {
    q: 'How does the platform work?',
    a: 'You describe your problem in simple language, optionally attach supporting context, and receive an AI-assisted category suggestion along with a recommended destination institution and instructions for official submission.',
  },
  {
    q: 'Do I need to know which institution handles my complaint?',
    a: 'No. You do not need to pick an institution when submitting a problem. The platform analyses your description and recommends the most suitable institution—or flags the report for human review when uncertain.',
  },
  {
    q: 'How does AI classify my report?',
    a: 'In the production system, a trained Natural Language Processing (NLP) model will analyse complaint text. In this frontend prototype, a clearly labelled simulated keyword classifier demonstrates the flow. AI recommendations never determine guilt or replace official review.',
  },
  {
    q: 'Can I report anonymously?',
    a: 'You can select an anonymous preference on the prototype form, but the portal does not promise absolute anonymity. Some receiving institutions require identifying details or in-person statements under their official reporting procedures.',
  },
  {
    q: 'Will my complaint automatically reach the institution?',
    a: 'Not unless an authorised integration is active. Displaying an institution’s website or contact instructions does NOT mean the institution has received your complaint. You must submit through the institution’s official reporting channel to receive an official case reference.',
  },
  {
    q: 'How can I track my referral?',
    a: 'Signed-in citizens can open Track Referrals to review their platform reference number, recommended institution, referral method, and timeline. The timeline clearly separates platform events from confirmed institutional updates.',
  },
  {
    q: 'Is my information protected?',
    a: 'The interface is designed around consent-first handling, role-separated dashboards, and privacy-safe aggregate analytics. In this demonstration version, data stays strictly in your browser’s localStorage until a secure FastAPI and PostgreSQL backend is built.',
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="public-page">
      <section className="public-hero">
        <div className="container">
          <span className="eyebrow">Frequently Asked Questions</span>
          <h1 className="public-hero-title">How Can We Help You?</h1>
          <p className="public-hero-sub">
            Clear answers about reporting public service challenges, AI-assisted
            classification, privacy, and how referrals work.
          </p>
        </div>
      </section>

      <section className="public-section">
        <div className="container faq-container">
          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <article
                  key={item.q}
                  className={`faq-item${isOpen ? ' faq-item--open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span className="faq-q-wrap">
                      <HelpCircle size={18} aria-hidden="true" />
                      <span>{item.q}</span>
                    </span>
                    <ChevronDown
                      size={19}
                      className={`faq-chevron${isOpen ? ' faq-chevron--open' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="faq-answer">
                      <p>{item.a}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="faq-cta-box">
            <h2>Still have a question?</h2>
            <p>
              Send a message through our contact page and explore how the
              demonstration portal works.
            </p>
            <Link to="/contact" className="btn btn-primary btn-nav">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
