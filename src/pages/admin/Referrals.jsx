import { ShieldAlert } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import { useApp } from '../../context/AppContext.jsx';

const PLATFORM_ALLOWED_STATUSES = [
  'Submitted to Platform',
  'Under Classification Review',
  'Referral Recommended',
  'Awaiting Citizen Submission',
  'Update Available',
];

export default function Referrals() {
  const { reports, updateReportStatus } = useApp();

  return (
    <div className="dash-page">
      <PageHeader
        title="Referral Management"
        subtitle="Monitor platform-side referral records. Official institutional acknowledgements cannot be fabricated."
        badge="Audit Safe"
      />

      <div className="callout callout--warning">
        <ShieldAlert size={18} aria-hidden="true" />
        <p>
          Administrators may update platform-side workflow statuses only.
          Statuses indicating <em>Institution Acknowledged</em> or{' '}
          <em>Referred Through Authorised Integration</em> must come exclusively
          from verified future backend integrations.
        </p>
      </div>

      <section className="surface-card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Report Reference</th>
                <th>Recommended Institution</th>
                <th>Referral Method</th>
                <th>Date</th>
                <th>Current Status</th>
                <th>Update Platform Status</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => {
                const locked =
                  r.status === 'Institution Acknowledged' ||
                  r.status === 'Referred Through Authorised Integration';
                return (
                  <tr key={r.id}>
                    <td className="td-mono">{r.id}</td>
                    <td>{r.recommendedInstitution}</td>
                    <td className="td-wrap">{r.referralMethod}</td>
                    <td>{r.referralDate || 'Pending'}</td>
                    <td>
                      <StatusBadge status={r.status} />
                    </td>
                    <td>
                      {locked ? (
                        <span className="muted-note">
                          Demo integration record (locked)
                        </span>
                      ) : (
                        <select
                          className="form-control form-select table-select"
                          aria-label={`Update status for ${r.id}`}
                          value={r.status}
                          onChange={(e) =>
                            updateReportStatus(r.id, e.target.value)
                          }
                        >
                          {PLATFORM_ALLOWED_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
