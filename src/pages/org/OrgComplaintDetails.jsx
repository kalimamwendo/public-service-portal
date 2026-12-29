import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  UserCheck,
  Shield,
  Send,
  Info,
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import { OrgCategoryPill, OrgStatusPill } from '../../components/org/OrgBadge.jsx';
import { ORG_STATUS_OPTIONS } from '../../data/mockOrgData.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useOrg } from '../../context/OrgContext.jsx';

export default function OrgComplaintDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const {
    complaints,
    staff,
    updateComplaintStatus,
    assignComplaintStaff,
    sendCitizenResponse,
  } = useOrg();

  const complaint = complaints.find((c) => c.id === id);
  const [reply, setReply] = useState('');
  const [nextStatus, setNextStatus] = useState('');

  if (!complaint) {
    return (
      <div className="surface-card empty-box">
        <h2>Complaint Not Found</h2>
        <Link to="/org/reports" className="btn btn-primary btn-nav">
          Back to Received Reports
        </Link>
      </div>
    );
  }

  const activeStaff = staff.filter((s) => s.status === 'Active');

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    sendCitizenResponse(
      complaint.id,
      reply,
      user?.name || 'John Chirwa',
      nextStatus || undefined
    );
    setReply('');
    setNextStatus('');
  };

  return (
    <div className="dash-page">
      <div style={{ marginBottom: -8 }}>
        <Link to="/org/reports" className="auth-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Received Reports</span>
        </Link>
      </div>

      <PageHeader
        title={`Complaint ${complaint.id}`}
        subtitle={`Assigned to ${complaint.assignedTo} • ${complaint.source}`}
        badge={`${complaint.priority} Priority (Demo)`}
      />

      <div className="rec-grid">
        <div className="org-detail-col">
          <section className="surface-card">
            <div className="card-head-row">
              <div className="rec-chips">
                <OrgCategoryPill category={complaint.category} />
                <OrgStatusPill status={complaint.status} />
              </div>
              <span className="org-date">{complaint.dateReceived}</span>
            </div>

            <h2 className="card-heading" style={{ marginBottom: 10 }}>
              Complaint Description
            </h2>
            <p className="org-full-desc">{complaint.description}</p>

            <div className="org-meta-row">
              <span>
                <MapPin size={15} aria-hidden="true" /> {complaint.location}
              </span>
              <span>
                <Calendar size={15} aria-hidden="true" /> {complaint.dateReceived}
              </span>
              <span>
                <Shield size={15} aria-hidden="true" /> {complaint.privacyMode}
              </span>
            </div>
          </section>

          <section className="surface-card">
            <h2 className="card-heading" style={{ marginBottom: 14 }}>
              Activity &amp; Citizen Communication
            </h2>

            {complaint.messages.length === 0 ? (
              <p className="side-note-p" style={{ marginBottom: 16 }}>
                No responses logged yet for this demonstration record.
              </p>
            ) : (
              <ul className="org-msg-list">
                {complaint.messages.map((m) => (
                  <li
                    key={m.id}
                    className={`org-msg-item org-msg-item--${m.sender}`}
                  >
                    <div className="org-msg-head">
                      <strong>{m.author}</strong>
                      <span>{m.time}</span>
                    </div>
                    <p>{m.body}</p>
                  </li>
                ))}
              </ul>
            )}

            <form className="org-reply-form" onSubmit={handleSendReply}>
              <label htmlFor="org-reply-box" className="form-label">
                Respond to Citizen (Simulated)
              </label>
              <textarea
                id="org-reply-box"
                rows={4}
                className="form-control form-textarea"
                placeholder="Write a clear, professional update or request for clarification..."
                value={reply}
                onChange={(e) => setReply(e.target.value)}
              />
              <div className="org-reply-bar">
                <select
                  className="form-control form-select filter-select"
                  aria-label="Optionally update status on send"
                  value={nextStatus}
                  onChange={(e) => setNextStatus(e.target.value)}
                >
                  <option value="">Keep status ({complaint.status})</option>
                  {ORG_STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      Update status → {s}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="btn btn-primary btn-nav"
                  disabled={!reply.trim()}
                >
                  <Send size={16} aria-hidden="true" />
                  <span>Send Response</span>
                </button>
              </div>
            </form>
          </section>
        </div>

        <aside className="rec-side">
          <section className="surface-card side-note-card">
            <h3>Case Status Control</h3>
            <label htmlFor="case-status-sel" className="form-hint">
              Update internal workflow status (demo)
            </label>
            <select
              id="case-status-sel"
              className="form-control form-select"
              style={{ marginTop: 8 }}
              value={complaint.status}
              onChange={(e) =>
                updateComplaintStatus(
                  complaint.id,
                  e.target.value,
                  user?.name || 'John Chirwa'
                )
              }
            >
              {ORG_STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </section>

          <section className="surface-card side-note-card">
            <div className="side-note-head">
              <UserCheck size={17} aria-hidden="true" />
              <h3>Assign Officer</h3>
            </div>
            <select
              className="form-control form-select"
              aria-label="Assign staff officer"
              value={complaint.assignedTo}
              onChange={(e) =>
                assignComplaintStaff(complaint.id, e.target.value)
              }
            >
              <option value="Unassigned">Unassigned</option>
              {activeStaff.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name} — {s.role}
                </option>
              ))}
            </select>
          </section>

          <div className="callout callout--info">
            <Info size={18} aria-hidden="true" />
            <p>
              Updates made here stay in local demonstration storage until live
              API integration is enabled.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
