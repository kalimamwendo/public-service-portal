import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, ExternalLink } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import { OrgStatusPill } from '../../components/org/OrgBadge.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useOrg } from '../../context/OrgContext.jsx';

const TEMPLATES = [
  'Thank you for reporting this matter. Our intake team has received your summary and placed it under review.',
  'Could you please share any supporting dates, locations, or reference documents to help our review?',
  'We are coordinating internally with the relevant unit and will share a status update once verified.',
];

export default function OrgRespond() {
  const { user } = useAuth();
  const { complaints, sendCitizenResponse } = useOrg();
  const [selectedId, setSelectedId] = useState(complaints[0]?.id || '');
  const [body, setBody] = useState('');
  const [setAwaiting, setSetAwaiting] = useState(true);

  const selected =
    complaints.find((c) => c.id === selectedId) || complaints[0] || null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selected || !body.trim()) return;
    sendCitizenResponse(
      selected.id,
      body,
      user?.name || 'John Chirwa',
      setAwaiting ? 'Awaiting Citizen Response' : undefined
    );
    setBody('');
  };

  return (
    <div className="dash-page">
      <PageHeader
        title="Respond to Citizens"
        subtitle="Draft and record official-style guidance updates or follow-up questions for assigned cases."
        badge="Simulated Messaging"
      />

      <div className="track-grid">
        <aside className="surface-card track-list-card">
          <h2 className="card-heading">Assigned Cases</h2>
          <ul className="track-report-list">
            {complaints.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  className={`track-list-btn${
                    selected?.id === c.id ? ' track-list-btn--active' : ''
                  }`}
                  onClick={() => setSelectedId(c.id)}
                >
                  <div className="track-list-top">
                    <span className="org-ref">{c.id}</span>
                    <span className="track-list-date">
                      {c.messages.length} msg
                    </span>
                  </div>
                  <strong className="track-list-cat">{c.summary}</strong>
                  <OrgStatusPill status={c.status} />
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <section className="surface-card">
          {selected ? (
            <>
              <div className="card-head-row">
                <div>
                  <span className="org-ref">{selected.id}</span>
                  <h2 className="card-heading">{selected.category}</h2>
                </div>
                <Link
                  to={`/org/reports/${selected.id}`}
                  className="inline-action-link"
                >
                  Full details <ExternalLink size={14} aria-hidden="true" />
                </Link>
              </div>

              <div className="submitted-quote">
                <span className="quote-label">Complaint Summary</span>
                <p>{selected.description}</p>
              </div>

              <ul className="org-msg-list">
                {selected.messages.length === 0 ? (
                  <li className="side-note-p">No messages recorded yet.</li>
                ) : (
                  selected.messages.map((m) => (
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
                  ))
                )}
              </ul>

              <div className="org-template-row">
                <span className="form-hint">Quick templates:</span>
                {TEMPLATES.map((tpl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="org-template-chip"
                    onClick={() => setBody(tpl)}
                  >
                    Template {idx + 1}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="org-reply-form">
                <textarea
                  rows={4}
                  className="form-control form-textarea"
                  placeholder="Write your response to the citizen..."
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                />
                <div className="org-reply-bar">
                  <label className="check-label">
                    <input
                      type="checkbox"
                      checked={setAwaiting}
                      onChange={(e) => setSetAwaiting(e.target.checked)}
                    />
                    <span>Set status to Awaiting Citizen Response</span>
                  </label>
                  <button
                    type="submit"
                    className="btn btn-primary btn-nav"
                    disabled={!body.trim()}
                  >
                    <Send size={16} aria-hidden="true" />
                    <span>Send Response</span>
                  </button>
                </div>
              </form>
            </>
          ) : (
            <p className="side-note-p">Select a case to respond.</p>
          )}
        </section>
      </div>
    </div>
  );
}
