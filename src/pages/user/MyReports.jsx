import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, FilePlus2, ChevronLeft, ChevronRight } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import { REPORT_STATUSES } from '../../data/mockReports.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useApp } from '../../context/AppContext.jsx';

const PAGE_SIZE = 5;

export default function MyReports() {
  const { user } = useAuth();
  const { reports, categories } = useApp();
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [page, setPage] = useState(1);

  const myReports = useMemo(
    () =>
      reports.filter(
        (r) => r.userId === user?.id || r.userId === 'user-citizen-1'
      ),
    [reports, user?.id]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return myReports.filter((r) => {
      const matchQ =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.recommendedInstitution.toLowerCase().includes(q);
      const matchCat = !categoryFilter || r.primaryCategory === categoryFilter;
      const matchStatus = !statusFilter || r.status === statusFilter;
      const matchDate = !dateFilter || r.submittedDate === dateFilter;
      return matchQ && matchCat && matchStatus && matchDate;
    });
  }, [myReports, query, categoryFilter, statusFilter, dateFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const rows = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <div className="dash-page">
      <PageHeader
        title="My Reports"
        subtitle="Review, filter, and open all reports associated with your account."
        badge="Sample Data"
        actions={
          <Link to="/dashboard/report" className="btn btn-primary btn-nav">
            <FilePlus2 size={17} aria-hidden="true" />
            <span>New Report</span>
          </Link>
        }
      />

      <section className="surface-card">
        <div className="filter-bar">
          <div className="filter-search">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search reference, description, or institution..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <select
            className="form-control form-select filter-select"
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            className="form-control form-select filter-select"
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Statuses</option>
            {REPORT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <input
            type="date"
            className="form-control filter-date"
            aria-label="Filter by submission date"
            value={dateFilter}
            onChange={(e) => {
              setDateFilter(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Reference Number</th>
                <th>Complaint Category</th>
                <th>Submission Date</th>
                <th>Recommended Institution</th>
                <th>Referral Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="td-mono">{r.id}</td>
                  <td>{r.primaryCategory}</td>
                  <td>{r.submittedDate}</td>
                  <td>{r.recommendedInstitution}</td>
                  <td>
                    <StatusBadge status={r.status} />
                  </td>
                  <td className="td-actions">
                    <Link
                      to={`/dashboard/recommendation/${r.id}`}
                      className="table-link"
                    >
                      Guidance
                    </Link>
                    <Link
                      to={`/dashboard/track-referrals?ref=${r.id}`}
                      className="table-link table-link--muted"
                    >
                      Track
                    </Link>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="td-empty">
                    No matching reports found. Try clearing your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="pagination-row">
          <span className="pagination-info">
            Showing {rows.length} of {filtered.length} reports
          </span>
          <div className="pagination-btns">
            <button
              type="button"
              className="btn btn-outline-dark btn-sz-sm"
              disabled={currentPage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft size={15} /> Prev
            </button>
            <span className="pagination-page">
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              className="btn btn-outline-dark btn-sz-sm"
              disabled={currentPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
