import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {
  FileText,
  Clock,
  Brain,
  Send,
  ArrowRight,
  ClipboardCheck,
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatCard from '../../components/dashboard/StatCard.jsx';
import { useApp } from '../../context/AppContext.jsx';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

const PALETTE = [
  '#087A3D',
  '#16A34A',
  '#064E32',
  '#0D9488',
  '#2563EB',
  '#D97706',
  '#64748B',
  '#94A3B8',
];

export default function AdminDashboard() {
  const { reports } = useApp();

  const stats = useMemo(() => {
    const total = reports.length;
    const awaiting = reports.filter(
      (r) => r.needsHumanReview || r.status === 'Under Classification Review'
    ).length;
    const classified = reports.filter((r) => !r.needsHumanReview).length;
    const referrals = reports.filter((r) =>
      [
        'Referral Recommended',
        'Awaiting Citizen Submission',
        'Referred Through Authorised Integration',
        'Institution Acknowledged',
      ].includes(r.status)
    ).length;
    return { total, awaiting, classified, referrals };
  }, [reports]);

  const byCategory = useMemo(() => {
    const map = {};
    reports.forEach((r) => {
      map[r.primaryCategory] = (map[r.primaryCategory] || 0) + 1;
    });
    return {
      labels: Object.keys(map),
      data: Object.values(map),
    };
  }, [reports]);

  const byInstitution = useMemo(() => {
    const map = {};
    reports.forEach((r) => {
      const short = r.recommendedInstitution
        .replace('Anti-Corruption Bureau (ACB)', 'ACB')
        .replace('Office of the Ombudsman', 'Ombudsman')
        .replace('Malawi Human Rights Commission (MHRC)', 'MHRC')
        .replace('Malawi Police Service', 'Police')
        .replace('Ministry of Health / Hospital Authority', 'MoH')
        .replace('Ministry of Education & Education Authorities', 'Education')
        .replace('Local Authorities (City & District Councils)', 'Councils');
      map[short] = (map[short] || 0) + 1;
    });
    return {
      labels: Object.keys(map),
      data: Object.values(map),
    };
  }, [reports]);

  const byStatus = useMemo(() => {
    const map = {};
    reports.forEach((r) => {
      map[r.status] = (map[r.status] || 0) + 1;
    });
    return {
      labels: Object.keys(map),
      data: Object.values(map),
    };
  }, [reports]);

  const timeSeriesData = {
    labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Sample Reports',
        data: [12, 19, 15, 24, 28, 21 + Math.max(0, reports.length - 7)],
        borderColor: '#087A3D',
        backgroundColor: 'rgba(8, 122, 61, 0.12)',
        tension: 0.35,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: '#087A3D',
      },
    ],
  };

  const baseChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } },
    },
  };

  return (
    <div className="dash-page">
      <PageHeader
        title="Administrator Dashboard"
        subtitle="Overview of complaint classifications, review queues, and referral recommendations."
        badge="Demonstration Data"
        actions={
          <Link
            to="/admin/classification-review"
            className="btn btn-primary btn-nav"
          >
            <ClipboardCheck size={17} aria-hidden="true" />
            <span>Review Queue ({stats.awaiting})</span>
          </Link>
        }
      />

      <section className="stats-grid-4">
        <StatCard
          label="Total Reports"
          value={stats.total}
          sublabel="Sample platform submissions"
          icon={FileText}
          tone="green"
        />
        <StatCard
          label="Reports Awaiting Review"
          value={stats.awaiting}
          sublabel="Low confidence / human check needed"
          icon={Clock}
          tone="amber"
        />
        <StatCard
          label="Reports Classified"
          value={stats.classified}
          sublabel="Demo AI confidence above threshold"
          icon={Brain}
          tone="blue"
        />
        <StatCard
          label="Referral Recommendations"
          value={stats.referrals}
          sublabel="Guidance issued or queued (sample)"
          icon={Send}
          tone="teal"
        />
      </section>

      <section className="charts-grid-2">
        <article className="surface-card chart-card">
          <div className="chart-head">
            <h2>Reports Over Time (Sample)</h2>
            <span className="chart-tag">Monthly trend</span>
          </div>
          <div className="chart-canvas-wrap">
            <Line
              data={timeSeriesData}
              options={{
                ...baseChartOptions,
                scales: { y: { beginAtZero: true } },
              }}
            />
          </div>
        </article>

        <article className="surface-card chart-card">
          <div className="chart-head">
            <h2>Reports by Category</h2>
            <span className="chart-tag">Live sample state</span>
          </div>
          <div className="chart-canvas-wrap">
            <Doughnut
              data={{
                labels: byCategory.labels,
                datasets: [
                  {
                    data: byCategory.data,
                    backgroundColor: PALETTE,
                    borderWidth: 1,
                  },
                ],
              }}
              options={baseChartOptions}
            />
          </div>
        </article>

        <article className="surface-card chart-card">
          <div className="chart-head">
            <h2>Reports by Institution</h2>
            <span className="chart-tag">Recommended destinations</span>
          </div>
          <div className="chart-canvas-wrap">
            <Bar
              data={{
                labels: byInstitution.labels,
                datasets: [
                  {
                    label: 'Reports',
                    data: byInstitution.data,
                    backgroundColor: '#087A3D',
                    borderRadius: 6,
                  },
                ],
              }}
              options={{
                ...baseChartOptions,
                scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
              }}
            />
          </div>
        </article>

        <article className="surface-card chart-card">
          <div className="chart-head">
            <h2>Referral Distribution</h2>
            <span className="chart-tag">By platform status</span>
          </div>
          <div className="chart-canvas-wrap">
            <Bar
              data={{
                labels: byStatus.labels,
                datasets: [
                  {
                    label: 'Count',
                    data: byStatus.data,
                    backgroundColor: '#16A34A',
                    borderRadius: 6,
                  },
                ],
              }}
              options={{
                ...baseChartOptions,
                indexAxis: 'y',
                scales: { x: { beginAtZero: true, ticks: { stepSize: 1 } } },
              }}
            />
          </div>
        </article>
      </section>

      <section className="surface-card">
        <div className="card-head-row">
          <div>
            <h2 className="card-heading">Reports Needing Review</h2>
            <p className="card-sub">
              Low-confidence AI classifications require human verification.
            </p>
          </div>
          <Link to="/admin/classification-review" className="inline-action-link">
            Open Review Queue <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <p className="admin-summary-note">
          Currently <strong>{stats.awaiting}</strong> report
          {stats.awaiting === 1 ? '' : 's'} flagged for human classification
          review out of <strong>{stats.total}</strong> total demonstration
          records.
        </p>
      </section>
    </div>
  );
}
