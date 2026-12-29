import { Link } from 'react-router-dom';
import {
  Brain,
  Building2,
  ShieldCheck,
  Scale,
  ArrowRight,
  Lock,
  FileCheck2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function About() {
  const { institutions } = useApp();

  return (
    <div className="public-page">
      <section className="public-hero">
        <div className="container">
          <span className="eyebrow">About the Portal</span>
          <h1 className="public-hero-title">
            Helping Citizens Reach the Right Public Institution
          </h1>
          <p className="public-hero-sub">
            The Malawi Public Service Complaint Portal is an intelligent civic
            intermediary designed to help citizens describe public service
            challenges in everyday language and identify the appropriate body
            responsible for handling them.
          </p>
        </div>
      </section>

      <section className="public-section">
        <div className="container">
          <div className="info-grid-2">
            <article className="info-card">
              <div className="info-card-icon" aria-hidden="true">
                <Scale size={24} />
              </div>
              <h2>The Challenge It Addresses</h2>
              <p>
                When citizens face corruption, delays, unfair treatment, or poor
                public service delivery, many do not know which statutory body
                or ministry holds the mandate to respond. Confusion leads to
                abandoned reports, misdirected submissions, and slower public
                accountability.
              </p>
            </article>

            <article className="info-card">
              <div className="info-card-icon" aria-hidden="true">
                <Brain size={24} />
              </div>
              <h2>How AI Assists Classification</h2>
              <p>
                Planned Natural Language Processing (NLP) models will analyse a
                citizen’s plain-language description, suggest primary and
                secondary categories, and flag uncertain reports for human
                classification review. AI outputs are strictly advisory
                recommendations—they never establish misconduct or replace legal
                decisions.
              </p>
            </article>

            <article className="info-card">
              <div className="info-card-icon" aria-hidden="true">
                <Building2 size={24} />
              </div>
              <h2>Working Alongside Existing Institutions</h2>
              <p>
                This platform does not replace oversight bodies, courts,
                ministries, or law enforcement agencies. Instead, it serves as a
                guiding bridge pointing citizens toward official reporting
                channels and, where formally authorised in future, structured
                referral integrations.
              </p>
            </article>

            <article className="info-card">
              <div className="info-card-icon" aria-hidden="true">
                <ShieldCheck size={24} />
              </div>
              <h2>Responsible Information Handling</h2>
              <p>
                Citizens are informed before any external referral step, and
                personal details are never published in aggregate analytics.
                Where anonymous reporting is requested, the platform clearly
                explains that receiving institutions apply their own official
                intake rules.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="public-section public-section--alt">
        <div className="container">
          <h2 className="sub-section-title">Example Destination Institutions</h2>
          <p className="sub-section-lead">
            Depending on the nature of the complaint, citizens may be guided
            toward bodies such as those listed below (demonstration directory):
          </p>
          <div className="institution-mini-grid">
            {institutions.filter((i) => i.active).map((inst) => (
              <article key={inst.id} className="inst-mini-card">
                <div className="inst-mini-head">
                  <Building2 size={18} aria-hidden="true" />
                  <h3>{inst.name}</h3>
                </div>
                <p>{inst.mandate}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="privacy" className="public-section">
        <div className="container">
          <div className="policy-stack">
            <article className="policy-card">
              <div className="policy-title-row">
                <Lock size={20} aria-hidden="true" />
                <h2>Privacy Notice (Prototype)</h2>
              </div>
              <p>
                This frontend demonstration stores mock records locally in your
                browser (`localStorage`) so you can explore the full user
                journey without a backend server. Do not enter sensitive real
                personal information, identification numbers, or real active
                evidence into this prototype.
              </p>
            </article>

            <article id="terms" className="policy-card">
              <div className="policy-title-row">
                <FileCheck2 size={20} aria-hidden="true" />
                <h2>Terms of Use (Prototype)</h2>
              </div>
              <p>
                Classification outputs, confidence indicators, and institutional
                referral links displayed in this prototype are illustrative
                demonstration data. Viewing an institution’s website link does
                not mean a report has been submitted to or acknowledged by that
                institution.
              </p>
            </article>
          </div>

          <div className="public-bottom-cta">
            <Link to="/register" className="btn btn-primary btn-hero">
              <span>Create a Demo Account</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/faqs" className="btn btn-outline-green btn-hero">
              <span>Read FAQs</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
