import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  BarChart3,
  ArrowRight,
  FileText,
  Clock,
  Play,
  Check,
  Flag,
  Zap,
  FilePlus2,
  MessageSquare,
  Users,
  PieChart,
  History,
} from 'lucide-react';
import orgBanner from '../../assets/org-banner.jpg';
import { OrgCategoryPill, OrgStatusPill } from '../../components/org/OrgBadge.jsx';
import {
  ORG_CATEGORY_BREAKDOWN,
  ORG_MONTHLY_SERIES_6M,
  ORG_MONTHLY_SERIES_12M,
} from '../../data/mockOrgData.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useOrg } from '../../context/OrgContext.jsx';

ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

export default function OrgDashboard() {
  const { user } = useAuth();
  const { complaints } = useOrg();
  const [range, setRange] = useState('6m');

  const displayName = user?.name || 'John Chirwa';
  const recentThree = complaints.slice(0, 3);

  // Sample KPI figures matching the reference demonstration while dynamically reflecting new changes
  const totalAdded = Math.max(0, complaints.length - 8);
  const stats = [
    {
      label: 'Total Reports Received',
      value: 28 + totalAdded,
      icon: FileText,
      tone: 'green',
    },
    {
      label: 'Awaiting Review',
      value:
        6 + complaints.filter((c) => c.status === 'Under Review').length,
      icon: Clock,
      tone: 'blue',
    },
    {
      label: 'In Progress',
      value:
        10 + complaints.filter((c) => c.status === 'In Progress').length,
      icon: Play,
      tone: 'amber',
    },
    {
      label: 'Awaiting Citizen Response',
      value:
        3 +
        complaints.filter((c) => c.status === 'Awaiting Citizen Response')
          .length,
      icon: Check,
      tone: 'green',
    },
    {
      label: 'Resolved',
      value: 12 + complaints.filter((c) => c.status === 'Resolved').length,
      icon: Flag,
      tone: 'purple',
    },
  ];

  const activeSeries =
    range === '12m' ? ORG_MONTHLY_SERIES_12M : ORG_MONTHLY_SERIES_6M;

  const lineData = {
    labels: activeSeries.labels,
    datasets: [
      {
        label: 'Assigned Reports (Sample)',
        data: activeSeries.values,
        borderColor: '#087A3D',
        backgroundColor: 'rgba(22, 163, 74, 0.14)',
        borderWidth: 2.5,
        pointRadius: 4.5,
        pointHoverRadius: 6,
        pointBackgroundColor: '#087A3D',
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 1.5,
        fill: true,
        tension: 0.25,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { mode: 'index', intersect: false },
    },
    scales: {
      x: {
        grid: { display: true, color: '#EEF2F0' },
        ticks: { color: '#475467', font: { size: 11.5 } },
      },
      y: {
        beginAtZero: true,
        max: 40,
        ticks: { stepSize: 10, color: '#475467', font: { size: 11.5 } },
        grid: { color: '#EEF2F0' },
      },
    },
  };

  const doughnutData = {
    labels: ORG_CATEGORY_BREAKDOWN.map((c) => c.label),
    datasets: [
      {
        data: ORG_CATEGORY_BREAKDOWN.map((c) => c.pct),
        backgroundColor: ORG_CATEGORY_BREAKDOWN.map((c) => c.color),
        borderColor: '#FFFFFF',
        borderWidth: 2,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '56%',
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.parsed}% (sample)`,
        },
      },
    },
  };

  return (
    <div className="org-dash">
      {/* Welcome Hero Banner Card */}
      <section className="org-welcome-card" aria-label="Organisation welcome">
        <div
          className="org-welcome-bg"
          style={{ backgroundImage: `url(${orgBanner})` }}
          aria-hidden="true"
        />
        <div className="org-welcome-overlay" aria-hidden="true" />
        <div className="org-welcome-content">
          <h1>Welcome, {displayName}!</h1>
          <p>Here is an overview of complaints assigned to your organisation.</p>
          <Link to="/org/reports" className="org-welcome-btn">
            <BarChart3 size={17} strokeWidth={2.2} aria-hidden="true" />
            <span>View Detailed Reports</span>
            <ArrowRight size={16} strokeWidth={2.3} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 5 Statistics Cards Row */}
      <section className="org-stats-row" aria-label="Organisation KPI summary">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.label} className="org-stat-card">
              <div
                className={`org-stat-icon org-stat-icon--${item.tone}`}
                aria-hidden="true"
              >
                <Icon size={22} strokeWidth={2.2} />
              </div>
              <div className="org-stat-copy">
                <span className="org-stat-num">{item.value}</span>
                <span className="org-stat-label">{item.label}</span>
              </div>
            </article>
          );
        })}
      </section>

      {/* Middle 3-Column Analytics + Quick Actions Grid */}
      <section className="org-mid-grid">
        <article className="org-panel">
          <div className="org-panel-head">
            <div className="org-panel-title-wrap">
              <BarChart3 size={20} className="org-panel-icon" aria-hidden="true" />
              <h2>Reports Overview</h2>
            </div>
            <select
              className="org-range-select"
              aria-label="Select chart timeframe"
              value={range}
              onChange={(e) => setRange(e.target.value)}
            >
              <option value="6m">Last 6 Months</option>
              <option value="12m">Last 12 Months</option>
            </select>
          </div>
          <div className="org-line-wrap">
            <Line data={lineData} options={lineOptions} />
          </div>
        </article>

        <article className="org-panel">
          <div className="org-panel-head">
            <div className="org-panel-title-wrap">
              <PieChart size={20} className="org-panel-icon" aria-hidden="true" />
              <h2>By Complaint Category</h2>
            </div>
          </div>
          <div className="org-donut-layout">
            <div className="org-donut-wrap">
              <Doughnut data={doughnutData} options={doughnutOptions} />
            </div>
            <ul className="org-donut-legend">
              {ORG_CATEGORY_BREAKDOWN.map((item) => (
                <li key={item.label}>
                  <span
                    className="org-legend-dot"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  <span className="org-legend-name">{item.label}</span>
                  <span className="org-legend-pct">{item.pct}%</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <article className="org-panel org-panel--quick">
          <div className="org-panel-head">
            <div className="org-panel-title-wrap">
              <Zap size={20} className="org-panel-icon" aria-hidden="true" />
              <h2>Quick Actions</h2>
            </div>
          </div>
          <div className="org-qa-stack">
            <Link to="/org/reports" className="org-qa-btn org-qa-btn--primary">
              <FilePlus2 size={18} aria-hidden="true" />
              <span>View New Reports</span>
            </Link>
            <Link to="/org/respond" className="org-qa-btn org-qa-btn--outline">
              <MessageSquare size={18} aria-hidden="true" />
              <span>Respond to Citizens</span>
            </Link>
            <Link to="/org/staff" className="org-qa-btn org-qa-btn--outline">
              <Users size={18} aria-hidden="true" />
              <span>Manage Staff</span>
            </Link>
          </div>
        </article>
      </section>

      {/* Bottom Recent Complaints Table */}
      <section className="org-panel">
        <div className="org-panel-head">
          <div className="org-panel-title-wrap">
            <History size={20} className="org-panel-icon" aria-hidden="true" />
            <h2>Recent Complaints</h2>
          </div>
          <Link to="/org/reports" className="org-view-all-link">
            <span>View All Reports</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="table-wrap">
          <table className="org-table">
            <thead>
              <tr>
                <th>Reference No.</th>
                <th>Complaint Summary</th>
                <th>Category</th>
                <th>Date Received</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentThree.map((item) => (
                <tr key={item.id}>
                  <td className="org-ref">{item.id}</td>
                  <td className="org-summary">{item.summary}</td>
                  <td>
                    <OrgCategoryPill category={item.category} />
                  </td>
                  <td className="org-date">{item.dateReceived}</td>
                  <td>
                    <OrgStatusPill status={item.status} />
                  </td>
                  <td>
                    <Link
                      to={`/org/reports/${item.id}`}
                      className="org-view-btn"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
