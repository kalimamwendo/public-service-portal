import { useState } from 'react';
import { Save, RotateCcw, Bell, ShieldCheck } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import InputField from '../../components/forms/InputField.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { useOrg } from '../../context/OrgContext.jsx';

export default function OrgSettings() {
  const { showToast } = useApp();
  const { resetOrgDemo } = useOrg();

  const [prefs, setPrefs] = useState({
    emailNewCases: true,
    slaReminders: true,
    digestWeekly: false,
  });
  const [slaDays, setSlaDays] = useState('5');

  return (
    <div className="dash-page">
      <PageHeader
        title="Settings"
        subtitle="Configure organisation intake notifications and demo workflow preferences."
      />

      <div className="settings-grid">
        <section className="surface-card">
          <div className="settings-head">
            <Bell size={19} aria-hidden="true" />
            <h2>Notification Alerts</h2>
          </div>
          <div className="toggle-list">
            <label className="toggle-row">
              <div>
                <strong>New Assigned Reports</strong>
                <span>Alert team members when new referrals arrive.</span>
              </div>
              <input
                type="checkbox"
                checked={prefs.emailNewCases}
                onChange={(e) =>
                  setPrefs({ ...prefs, emailNewCases: e.target.checked })
                }
              />
            </label>
            <label className="toggle-row">
              <div>
                <strong>Pending Review Reminders</strong>
                <span>Highlight complaints waiting longer than threshold.</span>
              </div>
              <input
                type="checkbox"
                checked={prefs.slaReminders}
                onChange={(e) =>
                  setPrefs({ ...prefs, slaReminders: e.target.checked })
                }
              />
            </label>
            <label className="toggle-row">
              <div>
                <strong>Weekly Summary Digest</strong>
                <span>Send aggregate status count summaries (future feature).</span>
              </div>
              <input
                type="checkbox"
                checked={prefs.digestWeekly}
                onChange={(e) =>
                  setPrefs({ ...prefs, digestWeekly: e.target.checked })
                }
              />
            </label>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-nav"
            onClick={() => showToast('Organisation alert settings saved (demo).')}
          >
            <Save size={16} aria-hidden="true" />
            <span>Save Preferences</span>
          </button>
        </section>

        <section className="surface-card">
          <div className="settings-head">
            <ShieldCheck size={19} aria-hidden="true" />
            <h2>Review Target &amp; Demo Data</h2>
          </div>
          <InputField
            id="org-sla"
            label="Target Initial Review Window (days)"
            type="number"
            min="1"
            max="30"
            value={slaDays}
            onChange={(e) => setSlaDays(e.target.value)}
          />
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary btn-nav"
              onClick={() => showToast('Review window saved (demo).')}
            >
              Save Target
            </button>
            <button
              type="button"
              className="btn btn-outline-dark btn-nav"
              onClick={resetOrgDemo}
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>Reset Org Demo Data</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
