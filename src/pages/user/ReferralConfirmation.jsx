import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  AlertTriangle,
  FolderOpen,
  Route,
  LayoutDashboard,
  ExternalLink,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function ReferralConfirmation() {
  const { id } = useParams();
  const { reports, institutions } = useApp();
  const report = reports.find((r) => r.id === id) || reports[0];

  if (!report) {
    return (
      <div className="surface-card empty-box">
        <h2>Referral Record Not Found</h2>
        <Link to="/dashboard" className="btn btn-primary btn-nav">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const inst = institutions.find((i) => i.id === report.recommendedInstitutionId);

  return (
    <div className="dash-page">
      <div className="surface-card confirm-card">
        <div className="success-circle success-circle--lg" aria-hidden="true">
          <CheckCircle2 size={42} />
        </div>
        <h1 className="confirm-title">Your Referral Guidance Is Ready.</h1>
        <p className="confirm-sub">
          Use the platform reference and official submission instructions below
          to submit your complaint directly to the recommended institution.
        </p>

        <dl className="confirm-details-grid">
          <div className="confirm-detail-item">
            <dt>Platform Reference Number</dt>
            <dd className="td-mono">{report.id}</dd>
          </div>
          <div className="confirm-detail-item">
            <dt>Recommended Institution</dt>
            <dd>{report.recommendedInstitution}</dd>
          </div>
          <div className="confirm-detail-item">
            <dt>Referral Date</dt>
            <dd>{report.referralDate || new Date().toISOString().slice(0, 10)}</dd>
          </div>
          <div className="confirm-detail-item">
            <dt>Referral Method</dt>
            <dd>{report.referralMethod}</dd>
          </div>
        </dl>

        <div className="callout callout--warning confirm-callout">
          <AlertTriangle size={19} aria-hidden="true" />
          <p>
            <strong>Important:</strong> No live authorised integration is
            connected in this prototype. You must submit your complaint directly
            through the institution&apos;s official channel. This portal does{' '}
            <em>not</em> generate an official institutional case number or claim
            that {report.recommendedInstitution} has acknowledged receipt.
          </p>
        </div>

        {inst && (
          <div className="confirm-instructions">
            <h2>Next Steps &amp; Submission Instructions</h2>
            <ol className="numbered-mini-list">
              {inst.instructions.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <a
              href={inst.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-green btn-nav"
            >
              <span>Open Official Website Reference</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        )}

        <div className="confirm-actions">
          <Link to="/dashboard/my-reports" className="btn btn-primary btn-nav">
            <FolderOpen size={17} aria-hidden="true" />
            <span>Go to My Reports</span>
          </Link>
          <Link
            to="/dashboard/track-referrals"
            className="btn btn-outline-green btn-nav"
          >
            <Route size={17} aria-hidden="true" />
            <span>View Referral Details</span>
          </Link>
          <Link to="/dashboard" className="btn btn-outline-dark btn-nav">
            <LayoutDashboard size={17} aria-hidden="true" />
            <span>Return to Dashboard</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
