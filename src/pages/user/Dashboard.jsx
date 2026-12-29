import { Link } from 'react-router-dom';
import {
  FilePlus2,
  FolderOpen,
  Route,
  FileText,
  Send,
  Clock,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatCard from '../../components/dashboard/StatCard.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function Dashboard() {
  const { user } = useAuth();
  const { reports } = useApp();

  const myReports = reports.filter(
    (r) => r.userId === user?.id || r.userId === 'user-citizen-1'
  );
  const totalCount = myReports.length;
  const referredCount = myReports.filter((r) =>
    [
      'Referral Recommended',
      'Awaiting Citizen Submission',
      'Referred Through Authorised Integration',
      'Institution Acknowledged',
    ].includes(r.status)
  ).length;
  const awaitingReviewCount = myReports.filter(
    (r) =>
      r.status === 'Under Classification Review' ||
      r.status === 'Submitted to Platform'
  ).length;
  const completedCount = myReports.filter(
    (r) => r.status === 'Institution Acknowledged'
  ).length;

  const recent = myReports.slice(0, 5);

  return (
    <div className="dash-page">
      <PageHeader
        title={`Welcome back, ${user?.name || 'Citizen'}`}
        subtitle="Here is an overview of your reports and referrals."
        badge="Sample Data"
        actions={
          <Link to="/dashboard/report" className="btn btn-primary btn-nav">
            <FilePlus2 size={17} aria-hidden="true" />
            <span>Report a New Problem</span>
          </Link>
        }
      />

      <section className="stats-grid-4" aria-label="Report summary statistics">
        <StatCard
          label="Total Reports"
          value={totalCount}
          sublabel="Sample submissions linked to account"
          icon={FileText}
          tone="green"
        />
        <StatCard
          label="Referred Reports"
          value={referredCount}
          sublabel="Guidance issued or sample referral"
          icon={Send}
          tone="teal"
        />
        <StatCard
          label="Awaiting Review"
          value={awaitingReviewCount}
          sublabel="Pending human classification check"
          icon={Clock}
          tone="amber"
        />
        <StatCard
          label="Resolved / Completed"
          value={completedCount}
          sublabel="Confirmed institutional closure (demo)"
          icon={CheckCircle2}
          tone="blue"
        />
      </section>

      <section className="surface-card">
        <div className="card-head-row">
          <div>
            <h2 className="card-heading">Recent Activity</h2>
            <p className="card-sub">
              Showing latest demonstration reports and referral destinations.
            </p>
          </div>
          <Link to="/dashboard/my-reports" className="inline-action-link">
            View all reports <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Reference Number</th>
                <th>Complaint Category</th>
                <th>Date Submitted</th>
                <th>Recommended Institution</th>
                <th>Referral Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((report) => (
                <tr key={report.id}>
                  <td className="td-mono">{report.id}</td>
                  <td>{report.primaryCategory}</td>
                  <td>{report.submittedDate}</td>
                  <td>{report.recommendedInstitution}</td>
                  <td>
                    <StatusBadge status={report.status} />
                  </td>
                  <td>
                    <Link
                      to={`/dashboard/recommendation/${report.id}`}
                      className="table-link"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
              {recent.length === 0 && (
                <tr>
                  <td colSpan={6} className="td-empty">
                    No reports submitted yet. Start by reporting a problem.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="quick-actions-grid" aria-label="Quick actions">
        <Link to="/dashboard/report" className="quick-action-card">
          <div className="qa-icon" aria-hidden="true">
            <FilePlus2 size={22} />
          </div>
          <div>
            <h3>Submit a New Report</h3>
            <p>Describe a public service problem and get destination guidance.</p>
          </div>
          <ArrowRight size={18} className="qa-arrow" aria-hidden="true" />
        </Link>

        <Link to="/dashboard/my-reports" className="quick-action-card">
          <div className="qa-icon" aria-hidden="true">
            <FolderOpen size={22} />
          </div>
          <div>
            <h3>View My Reports</h3>
            <p>Search, filter, and open all reports saved in your account.</p>
          </div>
          <ArrowRight size={18} className="qa-arrow" aria-hidden="true" />
        </Link>

        <Link to="/dashboard/track-referrals" className="quick-action-card">
          <div className="qa-icon" aria-hidden="true">
            <Route size={22} />
          </div>
          <div>
            <h3>Track a Referral</h3>
            <p>Inspect platform timelines and official submission guidance.</p>
          </div>
          <ArrowRight size={18} className="qa-arrow" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
