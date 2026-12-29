import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  Building2,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Info,
  Globe,
  FileText,
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import Modal from '../../components/common/Modal.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function Recommendation() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { reports, institutions, confirmReferralGuidance } = useApp();
  const [summaryOpen, setSummaryOpen] = useState(false);

  const report = reports.find((r) => r.id === id) || reports[0];
  if (!report) {
    return (
      <div className="surface-card empty-box">
        <h2>Recommendation Not Found</h2>
        <Link to="/dashboard/my-reports" className="btn btn-primary btn-nav">
          Back to My Reports
        </Link>
      </div>
    );
  }

  const primaryInst =
    institutions.find((i) => i.id === report.recommendedInstitutionId) ||
    institutions[0];
  const secondaryInst = report.secondaryInstitutionId
    ? institutions.find((i) => i.id === report.secondaryInstitutionId)
    : null;

  const handleContinue = () => {
    confirmReferralGuidance(report.id);
    navigate(`/dashboard/referral-confirmation/${report.id}`);
  };

  return (
    <div className="dash-page">
      <PageHeader
        title="Institution Recommendation"
        subtitle={`Reference: ${report.id}`}
        badge="Guidance Only"
      />

      <div className="rec-grid">
        <section className="surface-card rec-primary-card">
          <div className="rec-top-row">
            <div className="inst-badge-lg" aria-hidden="true">
              <Building2 size={30} />
            </div>
            <div className="rec-top-copy">
              <span className="eyebrow">Recommended Destination</span>
              <h2>{primaryInst.name}</h2>
              <div className="rec-chips">
                <StatusBadge status={report.status} />
                <span className="category-chip">{report.primaryCategory}</span>
              </div>
            </div>
          </div>

          <div className="rec-detail-block">
            <h3>Reason for Recommendation</h3>
            <p>{report.aiExplanation}</p>
          </div>

          <div className="rec-detail-block">
            <h3>Institution Mandate</h3>
            <p>{primaryInst.mandate}</p>
          </div>

          <div className="rec-info-split">
            <div className="info-box">
              <span className="info-box-label">
                <Globe size={15} aria-hidden="true" /> Official Website
              </span>
              <a
                href={primaryInst.website}
                target="_blank"
                rel="noopener noreferrer"
                className="info-box-link"
              >
                {primaryInst.website} <ExternalLink size={13} aria-hidden="true" />
              </a>
              <span className="info-box-note">
                Placeholder URL — verify before production use.
              </span>
            </div>

            <div className="info-box">
              <span className="info-box-label">
                <Info size={15} aria-hidden="true" /> Contact Details
              </span>
              <p className="info-box-p">{primaryInst.contactPlaceholder}</p>
            </div>
          </div>

          <div className="rec-detail-block">
            <h3>Official Reporting Instructions</h3>
            <ul className="check-list">
              {primaryInst.instructions.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="callout callout--warning">
            <AlertTriangle size={18} aria-hidden="true" />
            <p>
              <strong>Not Yet Submitted Externally:</strong> Displaying an
              institution&apos;s website link does <em>not</em> mean your report
              has been delivered to or received by {primaryInst.name}. Submit
              through their official reporting channel directly.
            </p>
          </div>

          <div className="action-row">
            <button
              type="button"
              className="btn btn-primary btn-hero"
              onClick={handleContinue}
            >
              <span>Continue to Official Reporting Channel</span>
              <ExternalLink size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-outline-green btn-nav"
              onClick={() => setSummaryOpen(true)}
            >
              <FileText size={16} aria-hidden="true" />
              <span>View Complaint Summary</span>
            </button>
            <Link
              to="/dashboard/my-reports"
              className="btn btn-outline-dark btn-nav"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to My Reports</span>
            </Link>
          </div>
        </section>

        <aside className="rec-side">
          {secondaryInst && (
            <div className="surface-card side-note-card">
              <span className="eyebrow">Alternative / Secondary Destination</span>
              <h3>{secondaryInst.name}</h3>
              <p className="side-note-p">
                Because your report also references{' '}
                <strong>{report.secondaryCategory}</strong>, this institution may
                also be relevant depending on the specific service aspect you
                wish to raise.
              </p>
              <a
                href={secondaryInst.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-action-link"
              >
                Reference website <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          )}

          <div className="surface-card side-note-card">
            <h3>Available Reporting Channels</h3>
            <ul className="bullet-list">
              {primaryInst.reportingChannels.map((ch) => (
                <li key={ch}>{ch}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <Modal
        open={summaryOpen}
        title={`Complaint Summary — ${report.id}`}
        subtitle="Platform record snapshot (sample data)"
        onClose={() => setSummaryOpen(false)}
        footer={
          <button
            type="button"
            className="btn btn-primary btn-nav"
            onClick={() => setSummaryOpen(false)}
          >
            Close
          </button>
        }
      >
        <dl className="summary-dl">
          <div>
            <dt>Sector</dt>
            <dd>{report.sector}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{report.location}</dd>
          </div>
          <div>
            <dt>Incident Date</dt>
            <dd>{report.incidentDate}</dd>
          </div>
          <div>
            <dt>Privacy Preference</dt>
            <dd>
              {report.privacyPreference === 'anonymous'
                ? 'Anonymous preference requested'
                : 'Identified report'}
            </dd>
          </div>
          <div>
            <dt>Description</dt>
            <dd>{report.description}</dd>
          </div>
        </dl>
      </Modal>
    </div>
  );
}
