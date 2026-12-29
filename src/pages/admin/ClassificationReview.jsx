import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import SelectField from '../../components/forms/SelectField.jsx';
import TextArea from '../../components/forms/TextArea.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function ClassificationReview() {
  const { reports, categories, institutions, updateReportClassification } =
    useApp();

  const reviewQueue = reports.filter(
    (r) => r.needsHumanReview || r.status === 'Under Classification Review'
  );

  const [drafts, setDrafts] = useState({});

  const getDraft = (r) =>
    drafts[r.id] || {
      categoryId: r.primaryCategoryId,
      institutionId: r.recommendedInstitutionId,
      note: '',
    };

  const setDraft = (id, patch, base) => {
    setDrafts((prev) => ({
      ...prev,
      [id]: { ...(prev[id] || base), ...patch },
    }));
  };

  return (
    <div className="dash-page">
      <PageHeader
        title="Classification Review"
        subtitle="Examine uncertain AI classifications and confirm or correct destination mappings before referral guidance proceeds."
        badge="Human-in-the-Loop"
      />

      <div className="callout callout--warning">
        <AlertTriangle size={18} aria-hidden="true" />
        <p>
          <strong>Human Review Policy:</strong> Low-confidence AI suggestions
          must be reviewed by an authorised reviewer before presenting final
          referral recommendations to citizens.
        </p>
      </div>

      {reviewQueue.length === 0 ? (
        <section className="surface-card empty-box">
          <div className="success-circle" aria-hidden="true">
            <CheckCircle2 size={32} />
          </div>
          <h2>Review Queue Is Clear</h2>
          <p>All current sample reports have verified classifications.</p>
        </section>
      ) : (
        <div className="review-stack">
          {reviewQueue.map((r) => {
            const draft = getDraft(r);
            return (
              <article key={r.id} className="surface-card review-card">
                <div className="review-card-top">
                  <div>
                    <span className="td-mono">{r.id}</span>
                    <span className="review-date">Submitted {r.submittedDate}</span>
                  </div>
                  <div className="review-badges">
                    <span className="conf-pill conf-pill--low">
                      Demo Confidence: {r.confidence}%
                    </span>
                    <StatusBadge status={r.status} />
                  </div>
                </div>

                <div className="submitted-quote">
                  <span className="quote-label">Complaint Description</span>
                  <p>&ldquo;{r.description}&rdquo;</p>
                </div>

                <div className="review-ai-meta">
                  <div>
                    <span className="meta-label">AI Primary Suggestion</span>
                    <strong>{r.primaryCategory}</strong>
                  </div>
                  <div>
                    <span className="meta-label">AI Secondary Suggestion</span>
                    <strong>{r.secondaryCategory || 'None'}</strong>
                  </div>
                  <div>
                    <span className="meta-label">Suggested Institution</span>
                    <strong>{r.recommendedInstitution}</strong>
                  </div>
                </div>

                <div className="form-grid-2">
                  <SelectField
                    id={`cat-${r.id}`}
                    label="Confirmed Category"
                    options={categories.map((c) => ({
                      value: c.id,
                      label: c.name,
                    }))}
                    value={draft.categoryId}
                    onChange={(e) =>
                      setDraft(r.id, { categoryId: e.target.value }, draft)
                    }
                  />
                  <SelectField
                    id={`inst-${r.id}`}
                    label="Confirmed Destination Institution"
                    options={institutions.map((i) => ({
                      value: i.id,
                      label: i.name,
                    }))}
                    value={draft.institutionId}
                    onChange={(e) =>
                      setDraft(r.id, { institutionId: e.target.value }, draft)
                    }
                  />
                </div>

                <TextArea
                  id={`note-${r.id}`}
                  label="Reviewer Note (Optional)"
                  rows={2}
                  placeholder="Document why this classification was confirmed or adjusted..."
                  value={draft.note}
                  onChange={(e) =>
                    setDraft(r.id, { note: e.target.value }, draft)
                  }
                />

                <div className="action-row">
                  <button
                    type="button"
                    className="btn btn-primary btn-nav"
                    onClick={() => updateReportClassification(r.id, draft)}
                  >
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Confirm &amp; Release Recommendation</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
