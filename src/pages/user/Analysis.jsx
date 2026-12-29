import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Brain,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Info,
  Sparkles,
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function Analysis() {
  const { id } = useParams();
  const { reports } = useApp();
  const report = reports.find((r) => r.id === id) || reports[0];

  const [progress, setProgress] = useState(18);
  const [phase, setPhase] = useState('analysing');

  useEffect(() => {
    setProgress(18);
    setPhase('analysing');

    const t1 = setTimeout(() => setProgress(54), 550);
    const t2 = setTimeout(() => setProgress(86), 1150);
    const t3 = setTimeout(() => {
      setProgress(100);
      setPhase('complete');
    }, 1750);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [id]);

  if (!report) {
    return (
      <div className="surface-card empty-box">
        <h2>Report Not Found</h2>
        <Link to="/dashboard/my-reports" className="btn btn-primary btn-nav">
          Back to My Reports
        </Link>
      </div>
    );
  }

  return (
    <div className="dash-page">
      <PageHeader
        title="AI Classification Analysis"
        subtitle={`Reference: ${report.id}`}
        badge="Simulated AI Output"
      />

      {phase === 'analysing' ? (
        <section className="surface-card analysis-loading-card">
          <div className="ai-orb" aria-hidden="true">
            <Brain size={46} strokeWidth={1.7} />
          </div>
          <h2>Analysing Your Report...</h2>
          <p className="analysis-loading-sub">
            Our AI is understanding your complaint, identifying its category and
            finding the right institution.
          </p>

          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="progress-caption">
            Processing text &amp; matching institutional mandates ({progress}%)
          </span>
        </section>
      ) : (
        <div className="analysis-result-grid">
          <section className="surface-card">
            <div className="analysis-result-head">
              <div className="result-badge-icon" aria-hidden="true">
                <Sparkles size={22} />
              </div>
              <div>
                <span className="eyebrow">Classification Complete (Demo)</span>
                <h2 className="card-heading">{report.primaryCategory}</h2>
              </div>
            </div>

            <div className="submitted-quote">
              <span className="quote-label">Report Summary</span>
              <p>&ldquo;{report.description}&rdquo;</p>
            </div>

            <div className="classification-meta-grid">
              <div className="meta-tile">
                <span className="meta-label">Primary Category</span>
                <strong>{report.primaryCategory}</strong>
              </div>
              <div className="meta-tile">
                <span className="meta-label">Secondary Category</span>
                <strong>{report.secondaryCategory || 'None identified'}</strong>
              </div>
              <div className="meta-tile">
                <span className="meta-label">Sample Confidence</span>
                <strong>{report.confidence}% (demo label)</strong>
                <div className="mini-bar">
                  <div
                    className={`mini-bar-fill${
                      report.confidence < 65 ? ' mini-bar-fill--warn' : ''
                    }`}
                    style={{ width: `${report.confidence}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="explanation-block">
              <h3>Why this category was suggested</h3>
              <p>{report.aiExplanation}</p>
            </div>

            {report.needsHumanReview ? (
              <div className="callout callout--warning">
                <AlertTriangle size={18} aria-hidden="true" />
                <p>
                  <strong>Human Review Recommended:</strong> Because the sample
                  confidence indicator is below threshold ({report.confidence}%),
                  this report has been queued for authorised reviewer
                  confirmation.
                </p>
              </div>
            ) : (
              <div className="callout callout--success">
                <CheckCircle2 size={18} aria-hidden="true" />
                <p>
                  Strong match found in this demonstration. Proceed to view the
                  recommended institution and official reporting instructions.
                </p>
              </div>
            )}

            <div className="callout callout--info">
              <Info size={18} aria-hidden="true" />
              <p>
                <strong>Important Disclaimer:</strong> AI classification is an
                automated recommendation to assist routing. It does not verify
                facts or establish that misconduct occurred.
              </p>
            </div>

            <div className="action-row">
              <Link
                to={`/dashboard/recommendation/${report.id}`}
                className="btn btn-primary btn-hero"
              >
                <span>View Recommended Institution</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                to="/dashboard/my-reports"
                className="btn btn-outline-dark btn-nav"
              >
                Back to My Reports
              </Link>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
