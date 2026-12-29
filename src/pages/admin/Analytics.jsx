import { useMemo } from 'react';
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
import { Bar, Line, Pie } from 'react-chartjs-2';
import { ShieldCheck, FileText, Building2, TrendingUp } from 'lucide-react';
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

const COLORS = [
  '#087A3D',
  '#16A34A',
  '#064E32',
  '#0D9488',
  '#2563EB',
  '#D97706',
  '#64748B',
];

export default function Analytics() {
  const { reports } = useApp();

  const sectorStats = useMemo(() => {
    const map = {};
    reports.forEach((r) => {
      map[r.sector] = (map[r.sector] || 0) + 1;
    });
    return { labels: Object.keys(map), data: Object.values(map) };
  }, [reports]);

  const regionStats = useMemo(() => {
    const map = {};
    reports.forEach((r) => {
      const region = (r.location || 'Unspecified').split('(')[0].trim();
      map[region] = (map[region] || 0) + 1;
    });
    return { labels: Object.keys(map), data: Object.values(map) };
  }, [reports]);

  const categoryStats = useMemo(() => {
    const map = {};
    reports.forEach((r) => {
      map[r.primaryCategory] = (map[r.primaryCategory] || 0) + 1;
    });
    return { labels: Object.keys(map), data: Object.values(map) };
  }, [reports]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } },
  };

  return (
    <div className="dash-page">
      <PageHeader
        title="Analytics Dashboard"
        subtitle="Aggregated, privacy-safe demonstration insights across complaint categories, sectors, and locations."
        badge="Demonstration Data Only"
      />

      <div className="callout callout--info">
        <ShieldCheck size={18} aria-hidden="true" />
        <p>
          <strong>Privacy-Safe Aggregation:</strong> Personal citizen names,
          emails, phone numbers, and free-text complaint identities are excluded
          from aggregate analytics views. All figures shown are demonstration
          data.
        </p>
      </div>

      <section className="stats-grid-4">
        <StatCard
          label="Total Reports Received"
          value={reports.length}
          sublabel="Sample dataset count"
          icon={FileText}
          tone="green"
        />
        <StatCard
          label="Active Service Sectors"
          value={sectorStats.labels.length}
          sublabel="Sectors represented in demo data"
          icon={TrendingUp}
          tone="teal"
        />
        <StatCard
          label="Top Institutions"
          value={
            new Set(reports.map((r) => r.recommendedInstitutionId)).size
          }
          sublabel="Distinct destinations matched"
          icon={Building2}
          tone="blue"
        />
        <StatCard
          label="Geographic Areas"
          value={regionStats.labels.length}
          sublabel="District/city buckets (sample)"
          icon={ShieldCheck}
          tone="amber"
        />
      </section>

      <section className="charts-grid-2">
        <article className="surface-card chart-card">
          <div className="chart-head">
            <h2>Distribution by Service Sector</h2>
            <span className="chart-tag">Demo Data</span>
          </div>
          <div className="chart-canvas-wrap">
            <Pie
              data={{
                labels: sectorStats.labels,
                datasets: [{ data: sectorStats.data, backgroundColor: COLORS }],
              }}
              options={chartOptions}
            />
          </div>
        </article>

        <article className="surface-card chart-card">
          <div className="chart-head">
            <h2>Distribution by Complaint Category</h2>
            <span className="chart-tag">Demo Data</span>
          </div>
          <div className="chart-canvas-wrap">
            <Bar
              data={{
                labels: categoryStats.labels,
                datasets: [
                  {
                    label: 'Reports',
                    data: categoryStats.data,
                    backgroundColor: '#087A3D',
                    borderRadius: 6,
                  },
                ],
              }}
              options={{
                ...chartOptions,
                scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
              }}
            />
          </div>
        </article>

        <article className="surface-card chart-card">
          <div className="chart-head">
            <h2>Geographic Distribution (Aggregate)</h2>
            <span className="chart-tag">Privacy-safe sample</span>
          </div>
          <div className="chart-canvas-wrap">
            <Bar
              data={{
                labels: regionStats.labels,
                datasets: [
                  {
                    label: 'Reports',
                    data: regionStats.data,
                    backgroundColor: '#16A34A',
                    borderRadius: 6,
                  },
                ],
              }}
              options={{
                ...chartOptions,
                scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
              }}
            />
          </div>
        </article>

        <article className="surface-card chart-card">
          <div className="chart-head">
            <h2>Monthly Volume Trend</h2>
            <span className="chart-tag">Illustrative</span>
          </div>
          <div className="chart-canvas-wrap">
            <Line
              data={{
                labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [
                  {
                    label: 'Submissions',
                    data: [12, 19, 15, 24, 28, 21],
                    borderColor: '#064E32',
                    backgroundColor: 'rgba(6, 78, 50, 0.12)',
                    tension: 0.35,
                    fill: true,
                  },
                ],
              }}
              options={{
                ...chartOptions,
                scales: { y: { beginAtZero: true } },
              }}
            />
          </div>
        </article>
      </section>
    </div>
  );
}
