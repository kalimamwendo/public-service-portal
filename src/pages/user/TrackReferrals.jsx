import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  Clock,
  Info,
  ExternalLink,
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function TrackReferrals() {
  const { user } = useAuth();
  const { reports, institutions } = useApp();
  const [searchParams] = useSearchParams();

  const myReports = useMemo(
    () =>
      reports.filter(
        (r) => r.userId === user?.id || r.userId === 'user-citizen-1'
      ),
    [reports, user?.id]
  );

  const initialRef = searchParams.get('ref');
  const [selectedId, setSelectedId] = useState(
    initialRef && myReports.some((r) => r.id === initialRef)
      ? initialRef
      : myReports[0]?.id || ''
  );

  const selected =
    myReports.find((r) => r.id === selectedId) || myReports[0] || null;
  const inst = selected
    ? institutions.find((i) => i.id === selected.recommendedInstitutionId)
    : null;

  return (
    <div className="dash-page">
      <PageHeader
        title="Track Referrals"
        subtitle="Inspect platform referral records separately from confirmed institutional updates."
        badge="Demo Tracking"
      />

      <div className="track-grid">
        <aside className="surface-card track-list-card">
          <h2 className="card-heading">Select a Report</h2>
          <ul className="track-report-list">
            {myReports.map((r) => {
              const active = selected?.id === r.id;
              return (
                <li key={r.id}>
                  <button
                    type="button"
                    className={`track-list-btn${active ? ' track-list-btn--active' : ''}`}
                    onClick={() => setSelectedId(r.id)}
                  >
                    <div className="track-list-top">
                      <span className="td-mono">{r.id}</span>
                      <span className="track-list-date">{r.submittedDate}</span>
                    </div>
                    <strong className="track-list-cat">{r.primaryCategory}</strong>
                    <StatusBadge status={r.status} />
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <section className="surface-card track-detail-card">
          {selected ? (
            <>
              <div className="card-head-row">
                <div>
                  <span className="td-mono">{selected.id}</span>
                  <h2 className="card-heading">{selected.recommendedInstitution}</h2>
                </div>
                <StatusBadge status={selected.status} />
              </div>

              <dl className="track-meta-grid">
                <div>
                  <dt>Complaint Category</dt>
                  <dd>{selected.primaryCategory}</dd>
                </div>
                <div>
                  <dt>Referral Method</dt>
                  <dd>{selected.referralMethod}</dd>
                </div>
                <div>
                  <dt>Referral Date</dt>
                  <dd>{selected.referralDate || 'Pending review'}</dd>
                </div>
                <div>
                  <dt>Verified Acknowledgement</dt>
                  <dd>
                    {selected.status === 'Institution Acknowledged'
                      ? 'Sample acknowledgement record (demo)'
                      : 'Not yet confirmed by institution'}
                  </dd>
                </div>
              </dl>

              <div className="timeline-legend">
                <span className="legend-item">
                  <span className="legend-dot legend-dot--platform" />
                  Platform Event
                </span>
                <span className="legend-item">
                  <span className="legend-dot legend-dot--institution" />
                  External Institution Update (Demo)
                </span>
              </div>

              <ol className="timeline">
                {selected.timeline.map((event) => {
                  const isInst = event.type === 'institution';
                  return (
                    <li
                      key={event.id}
                      className={`timeline-item${isInst ? ' timeline-item--inst' : ''}`}
                    >
                      <span className="timeline-marker" aria-hidden="true">
                        {isInst ? (
                          <Building2 size={14} />
                        ) : (
                          <CheckCircle2 size={14} />
                        )}
                      </span>
                      <div className="timeline-content">
                        <div className="timeline-head">
                          <strong>{event.title}</strong>
                          <span className="timeline-date">
                            <Clock size={12} aria-hidden="true" /> {event.date}
                          </span>
                        </div>
                        <span className="timeline-origin">
                          {isInst
                            ? 'Confirmed External Update (Demonstration)'
                            : 'Platform Event'}
                        </span>
                        <p>{event.note}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="callout callout--info">
                <Info size={18} aria-hidden="true" />
                <p>
                  Platform events reflect activity within the portal only. Real
                  external institution statuses will only appear once authorised
                  integrations are live.
                </p>
              </div>

              <div className="action-row">
                <Link
                  to={`/dashboard/recommendation/${selected.id}`}
                  className="btn btn-primary btn-nav"
                >
                  View Referral Guidance
                </Link>
                {inst && (
                  <a
                    href={inst.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-dark btn-nav"
                  >
                    Institution Website <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </>
          ) : (
            <div className="empty-box">
              <p>Select a report to view its referral timeline.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
