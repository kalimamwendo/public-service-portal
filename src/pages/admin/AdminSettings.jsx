import { useState } from 'react';
import { Save, RotateCcw, ShieldCheck } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import InputField from '../../components/forms/InputField.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function AdminSettings() {
  const { showToast, resetDemoData } = useApp();
  const [threshold, setThreshold] = useState('65');
  const [apiBaseUrl, setApiBaseUrl] = useState('http://localhost:8000/api/v1');

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Administrator settings saved locally (demo).');
  };

  return (
    <div className="dash-page">
      <PageHeader
        title="Administrator Settings"
        subtitle="Configure demonstration routing thresholds and future backend integration settings."
      />

      <div className="settings-grid">
        <section className="surface-card">
          <div className="settings-head">
            <ShieldCheck size={19} aria-hidden="true" />
            <h2>Classification &amp; Integration (Preview)</h2>
          </div>
          <form onSubmit={handleSave}>
            <InputField
              id="admin-threshold"
              label="Human Review Confidence Threshold (%)"
              type="number"
              min="30"
              max="95"
              value={threshold}
              hint="Reports scoring below this confidence level are routed to Classification Review."
              onChange={(e) => setThreshold(e.target.value)}
            />
            <InputField
              id="admin-api"
              label="Future FastAPI Base URL (Placeholder)"
              value={apiBaseUrl}
              hint="Not connected in this frontend prototype."
              onChange={(e) => setApiBaseUrl(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-nav">
              <Save size={16} aria-hidden="true" />
              <span>Save Configuration</span>
            </button>
          </form>
        </section>

        <section className="surface-card">
          <div className="settings-head">
            <RotateCcw size={19} aria-hidden="true" />
            <h2>Demonstration Data</h2>
          </div>
          <p className="side-note-p" style={{ marginBottom: 18 }}>
            Restore all sample reports, notifications, categories, and
            institutions to their default initial state in localStorage.
          </p>
          <button
            type="button"
            className="btn btn-outline-dark btn-nav"
            onClick={resetDemoData}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>Reset All Demo Data</span>
          </button>
        </section>
      </div>
    </div>
  );
}
