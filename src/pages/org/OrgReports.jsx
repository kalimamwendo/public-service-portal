import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, FileText } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import { OrgCategoryPill, OrgStatusPill } from '../../components/org/OrgBadge.jsx';
import { ORG_STATUS_OPTIONS } from '../../data/mockOrgData.js';
import { useOrg } from '../../context/OrgContext.jsx';

export default function OrgReports({
  presetStatus = '',
  title = 'Received Reports',
  subtitle = 'All demonstration complaints assigned or referred to your organisation.',
}) {
  const { complaints } = useOrg();
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState(presetStatus);

  const activeStatus = presetStatus || statusFilter;

  const categories = useMemo(
    () => Array.from(new Set(complaints.map((c) => c.category))),
    [complaints]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return complaints.filter((c) => {
      const mQ =
        !q ||
        c.id.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.assignedTo.toLowerCase().includes(q);
      const mC = !categoryFilter || c.category === categoryFilter;
      const mS = !activeStatus || c.status === activeStatus;
      return mQ && mC && mS;
    });
  }, [complaints, query, categoryFilter, activeStatus]);

  return (
    <div className="dash-page">
      <PageHeader
        title={title}
        subtitle={subtitle}
        badge={`${filtered.length} Sample Record${filtered.length === 1 ? '' : 's'}`}
      />

      <section className="surface-card">
        <div className="filter-bar">
          <div className="filter-search">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search reference, complaint summary, or assigned officer..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select
            className="form-control form-select filter-select"
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {!presetStatus && (
            <select
              className="form-control form-select filter-select"
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              {ORG_STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="table-wrap">
          <table className="org-table">
            <thead>
              <tr>
                <th>Reference No.</th>
                <th>Complaint Summary</th>
                <th>Category</th>
                <th>Assigned Officer</th>
                <th>Date Received</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td className="org-ref">{item.id}</td>
                  <td className="org-summary" title={item.description}>
                    {item.summary}
                  </td>
                  <td>
                    <OrgCategoryPill category={item.category} />
                  </td>
                  <td>{item.assignedTo}</td>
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
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="td-empty">
                    <FileText size={24} style={{ margin: '0 auto 6px', opacity: 0.45 }} />
                    <div>No complaints match your current filter.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
