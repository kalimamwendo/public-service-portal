import { useState } from 'react';
import { Lock, Bell, ShieldCheck, Save } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import InputField from '../../components/forms/InputField.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function Settings() {
  const { showToast, resetDemoData } = useApp();

  const [prefs, setPrefs] = useState({
    emailAlerts: true,
    smsAlerts: false,
    platformUpdates: true,
    defaultAnonymous: false,
    saveDrafts: true,
  });

  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [pwError, setPwError] = useState('');

  const handlePasswordSave = (e) => {
    e.preventDefault();
    if (!pw.current || pw.next.length < 8) {
      setPwError('Enter current password and a new password (min 8 characters).');
      return;
    }
    if (pw.next !== pw.confirm) {
      setPwError('New password confirmation does not match.');
      return;
    }
    setPwError('');
    setPw({ current: '', next: '', confirm: '' });
    showToast('Password change simulated (no live backend connected).');
  };

  return (
    <div className="dash-page">
      <PageHeader
        title="Settings"
        subtitle="Manage account security, notification, and privacy preferences."
      />

      <div className="settings-grid">
        <section className="surface-card">
          <div className="settings-head">
            <Bell size={19} aria-hidden="true" />
            <h2>Notification Preferences</h2>
          </div>
          <div className="toggle-list">
            <label className="toggle-row">
              <div>
                <strong>Email Referral Updates</strong>
                <span>Receive notices when guidance or status changes occur.</span>
              </div>
              <input
                type="checkbox"
                checked={prefs.emailAlerts}
                onChange={(e) =>
                  setPrefs({ ...prefs, emailAlerts: e.target.checked })
                }
              />
            </label>
            <label className="toggle-row">
              <div>
                <strong>SMS Alerts (Future Feature)</strong>
                <span>Optional mobile alerts once SMS gateway is integrated.</span>
              </div>
              <input
                type="checkbox"
                checked={prefs.smsAlerts}
                onChange={(e) =>
                  setPrefs({ ...prefs, smsAlerts: e.target.checked })
                }
              />
            </label>
            <label className="toggle-row">
              <div>
                <strong>Portal Announcements</strong>
                <span>Updates about newly onboarded institutions.</span>
              </div>
              <input
                type="checkbox"
                checked={prefs.platformUpdates}
                onChange={(e) =>
                  setPrefs({ ...prefs, platformUpdates: e.target.checked })
                }
              />
            </label>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-nav"
            onClick={() => showToast('Notification preferences saved (demo).')}
          >
            <Save size={16} aria-hidden="true" />
            <span>Save Preferences</span>
          </button>
        </section>

        <section className="surface-card">
          <div className="settings-head">
            <ShieldCheck size={19} aria-hidden="true" />
            <h2>Privacy Preferences</h2>
          </div>
          <div className="toggle-list">
            <label className="toggle-row">
              <div>
                <strong>Default Anonymous Preference</strong>
                <span>Pre-select anonymous preference on new reports.</span>
              </div>
              <input
                type="checkbox"
                checked={prefs.defaultAnonymous}
                onChange={(e) =>
                  setPrefs({ ...prefs, defaultAnonymous: e.target.checked })
                }
              />
            </label>
            <label className="toggle-row">
              <div>
                <strong>Reset Demonstration Data</strong>
                <span>Restore initial sample reports, notifications, and institutions.</span>
              </div>
              <button
                type="button"
                className="btn btn-outline-dark btn-sz-sm"
                onClick={resetDemoData}
              >
                Reset Data
              </button>
            </label>
          </div>
        </section>

        <section className="surface-card settings-span-2">
          <div className="settings-head">
            <Lock size={19} aria-hidden="true" />
            <h2>Change Password (Simulated)</h2>
          </div>
          <form onSubmit={handlePasswordSave} noValidate>
            <div className="form-grid-3">
              <InputField
                id="pw-current"
                label="Current Password"
                type="password"
                value={pw.current}
                onChange={(e) => setPw({ ...pw, current: e.target.value })}
              />
              <InputField
                id="pw-next"
                label="New Password"
                type="password"
                value={pw.next}
                onChange={(e) => setPw({ ...pw, next: e.target.value })}
              />
              <InputField
                id="pw-confirm"
                label="Confirm New Password"
                type="password"
                value={pw.confirm}
                onChange={(e) => setPw({ ...pw, confirm: e.target.value })}
              />
            </div>
            {pwError && (
              <p className="form-error" role="alert">
                {pwError}
              </p>
            )}
            <button type="submit" className="btn btn-primary btn-nav">
              Update Password
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
