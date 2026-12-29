import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import Modal from '../../components/common/Modal.jsx';
import { REPORT_STATUSES } from '../../data/mockReports.js';
import { useApp } from '../../context/AppContext.jsx';

const PAGE_SIZE = 6;

export default function Reports() {
  const { reports, categories } = useApp();
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [catFilter, setCatFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reports.filter((r) => {
      const mQ =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.recommendedInstitution.toLowerCase().includes(q);
      const mC = !catFilter || r.primaryCategory === catFilter;
      const mS = !statusFilter || r.status === statusFilter;
      return mQ && mC && mS;
    });
  }, [reports, query, catFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const cur = Math.min(page, totalPages);
  const rows = filtered.slice((cur - 1) * PAGE_SIZE, cur * PAGE_SIZE);

  return (
    <div className="dash-page">
      <PageHeader
        title="All Reports"
        subtitle="Inspect, search, and filter all demonstration complaints submitted to the platform."
        badge="Demonstration Data"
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
            value={catFilter}
            onChange={(e) => {
              setCatFilter(e.target.value);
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
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Review Statuses</option>
            {REPORT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Report Reference</th>
                <th>Description</th>
                <th>Predicted Category</th>
                <th>Confidence</th>
                <th>Recommended Institution</th>
                <th>Date</th>
                <th>Review Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="td-mono">{r.id}</td>
                  <td className="td-truncate" title={r.description}>
                    {r.description}
                  </td>
                  <td>{r.primaryCategory}</td>
                  <td>
                    <span
                      className={`conf-pill${
                        r.confidence < 65 ? ' conf-pill--low' : ''
                      }`}
                    >
                      {r.confidence}%
                    </span>
                  </td>
                  <td>{r.recommendedInstitution}</td>
                  <td>{r.submittedDate}</td>
                  <td>
                    <StatusBadge status={r.status} />
                  </td>
                  <td className="td-actions">
                    <button
                      type="button"
                      className="btn-link-inline"
                      onClick={() => setSelected(r)}
                    >
                      Inspect
                    </button>
                    {r.needsHumanReview && (
                      <Link
                        to="/admin/classification-review"
                        className="table-link"
                      >
                        Review
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={8} className="td-empty">
                    No reports match your current filters.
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
              disabled={cur <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft size={15} /> Prev
            </button>
            <span className="pagination-page">
              Page {cur} of {totalPages}
            </span>
            <button
              type="button"
              className="btn btn-outline-dark btn-sz-sm"
              disabled={cur >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(selected)}
        title={selected ? `Report ${selected.id}` : ''}
        subtitle="Administrative record preview (privacy-safe demo view)"
        onClose={() => setSelected(null)}
        footer={
          <button
            type="button"
            className="btn btn-primary btn-nav"
            onClick={() => setSelected(null)}
          >
            Close
          </button>
        }
      >
        {selected && (
          <dl className="summary-dl">
            <div>
              <dt>Description</dt>
              <dd>{selected.description}</dd>
            </div>
            <div>
              <dt>Sector / Location</dt>
              <dd>
                {selected.sector} — {selected.location}
              </dd>
            </div>
            <div>
              <dt>Predicted Category</dt>
              <dd>
                {selected.primaryCategory} ({selected.confidence}% sample
                confidence)
              </dd>
            </div>
            <div>
              <dt>Recommended Institution</dt>
              <dd>{selected.recommendedInstitution}</dd>
            </div>
            <div>
              <dt>AI Rationale</dt>
              <dd>{selected.aiExplanation}</dd>
            </div>
          </dl>
        )}
      </Modal>
    </div>
  );
}
