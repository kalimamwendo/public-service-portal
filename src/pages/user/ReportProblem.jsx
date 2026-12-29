import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ShieldAlert, Send, Info } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import TextArea from '../../components/forms/TextArea.jsx';
import SelectField from '../../components/forms/SelectField.jsx';
import InputField from '../../components/forms/InputField.jsx';
import FileUpload from '../../components/forms/FileUpload.jsx';
import { SERVICE_SECTORS } from '../../data/mockCategories.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useApp } from '../../context/AppContext.jsx';

const SAMPLE_PROMPT =
  'An employee at a government hospital demanded extra money before providing urgent service.';

export default function ReportProblem() {
  const { user } = useAuth();
  const { createReport, showToast } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    description: '',
    sector: '',
    location: '',
    incidentDate: new Date().toISOString().slice(0, 10),
    evidenceFiles: [],
    privacyPreference: 'identified',
    consentGiven: false,
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (form.description.trim().length < 20) {
      next.description =
        'Please describe the problem in at least 20 characters so our system can analyse it.';
    }
    if (!form.sector) {
      next.sector = 'Please select the public service sector.';
    }
    if (!form.location.trim()) {
      next.location = 'Please provide the location where the incident occurred.';
    }
    if (!form.incidentDate) {
      next.incidentDate = 'Please select the date of the incident.';
    }
    if (!form.consentGiven) {
      next.consentGiven =
        'Please confirm your consent to analyse this demonstration report.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const report = createReport(form, user);
    showToast(`Report ${report.id} submitted. Starting AI analysis...`);
    navigate(`/dashboard/analysis/${report.id}`);
  };

  return (
    <div className="dash-page">
      <PageHeader
        title="Report a Problem"
        subtitle="Tell us what happened. Our system will help identify the appropriate institution."
        badge="No Institution Selection Needed"
      />

      <div className="report-layout">
        <form className="surface-card report-form-card" onSubmit={handleSubmit} noValidate>
          <div className="sample-prompt-bar">
            <div className="sample-prompt-copy">
              <Sparkles size={16} aria-hidden="true" />
              <span>Want to test the AI classifier quickly?</span>
            </div>
            <button
              type="button"
              className="btn-link-inline"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  description: SAMPLE_PROMPT,
                  sector: 'Healthcare',
                  location: 'Lilongwe (Sample District)',
                }))
              }
            >
              Fill sample report
            </button>
          </div>

          <TextArea
            id="report-description"
            label="1. Describe Your Problem"
            required
            rows={6}
            placeholder="Describe the problem you experienced. Include relevant details about what happened..."
            hint="You do not need to know which institution handles this issue. Write in simple, factual language."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            error={errors.description}
          />

          <div className="form-grid-2">
            <SelectField
              id="report-sector"
              label="2. Public Service Sector"
              required
              placeholder="Select a sector..."
              options={SERVICE_SECTORS}
              value={form.sector}
              onChange={(e) => setForm({ ...form, sector: e.target.value })}
              error={errors.sector}
            />
            <InputField
              id="report-date"
              label="4. Date of Incident"
              type="date"
              required
              max={new Date().toISOString().slice(0, 10)}
              value={form.incidentDate}
              onChange={(e) =>
                setForm({ ...form, incidentDate: e.target.value })
              }
              error={errors.incidentDate}
            />
          </div>

          <InputField
            id="report-location"
            label="3. Location"
            required
            placeholder="e.g., Lilongwe, Blantyre, Zomba, or district/area name"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            error={errors.location}
          />

          <FileUpload
            id="report-evidence"
            label="5. Supporting Evidence (Optional)"
            files={form.evidenceFiles}
            onChange={(files) => setForm({ ...form, evidenceFiles: files })}
          />

          <fieldset className="privacy-fieldset">
            <legend className="form-label">6. Privacy Preference</legend>
            <div className="radio-card-grid">
              <label
                className={`radio-card${
                  form.privacyPreference === 'identified'
                    ? ' radio-card--active'
                    : ''
                }`}
              >
                <input
                  type="radio"
                  name="privacyPreference"
                  value="identified"
                  checked={form.privacyPreference === 'identified'}
                  onChange={(e) =>
                    setForm({ ...form, privacyPreference: e.target.value })
                  }
                />
                <div>
                  <strong>Identified Report</strong>
                  <span>
                    Include your contact details if follow-up is needed by an
                    official channel.
                  </span>
                </div>
              </label>

              <label
                className={`radio-card${
                  form.privacyPreference === 'anonymous'
                    ? ' radio-card--active'
                    : ''
                }`}
              >
                <input
                  type="radio"
                  name="privacyPreference"
                  value="anonymous"
                  checked={form.privacyPreference === 'anonymous'}
                  onChange={(e) =>
                    setForm({ ...form, privacyPreference: e.target.value })
                  }
                />
                <div>
                  <strong>Request Anonymous Preference</strong>
                  <span>
                    Do not attach your name to platform guidance summaries.
                  </span>
                </div>
              </label>
            </div>

            <div className="callout callout--warning">
              <ShieldAlert size={18} aria-hidden="true" />
              <p>
                <strong>Important Privacy Notice:</strong> This platform does
                not promise absolute anonymity. Some receiving institutions
                require identifying information or in-person statements under
                their official reporting channels.
              </p>
            </div>
          </fieldset>

          <div className="consent-box">
            <label className="check-label">
              <input
                type="checkbox"
                checked={form.consentGiven}
                onChange={(e) =>
                  setForm({ ...form, consentGiven: e.target.checked })
                }
              />
              <span>
                <strong>7. Consent:</strong> I understand this demonstration
                uses simulated AI classification to recommend a reporting
                destination. Any external forwarding to an institution requires
                my separate consent and official submission.
              </span>
            </label>
            {errors.consentGiven && (
              <p className="form-error" role="alert">
                {errors.consentGiven}
              </p>
            )}
          </div>

          <div className="form-submit-row">
            <button type="submit" className="btn btn-primary btn-hero">
              <Send size={18} aria-hidden="true" />
              <span>Submit Report</span>
            </button>
          </div>
        </form>

        <aside className="report-side-notes">
          <div className="surface-card side-note-card">
            <div className="side-note-head">
              <Info size={18} aria-hidden="true" />
              <h3>How Classification Works</h3>
            </div>
            <ol className="numbered-mini-list">
              <li>You describe the problem in everyday language.</li>
              <li>Our system analyses keywords and service sector context.</li>
              <li>
                You receive a recommended institution and instructions for
                official submission.
              </li>
              <li>
                Uncertain cases are flagged for human classification review.
              </li>
            </ol>
          </div>

          <div className="surface-card side-note-card">
            <h3>What Not to Include</h3>
            <p className="side-note-p">
              Since this is a frontend demonstration prototype, avoid entering
              national ID numbers, bank details, medical records, or active
              confidential evidence.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
