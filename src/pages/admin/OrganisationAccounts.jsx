import { useState, useMemo } from 'react';
import {
  UserPlus,
  Building2,
  Edit3,
  Power,
  Trash2,
  Search,
  Eye,
  EyeOff,
  Info,
  Copy,
  Check,
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import Modal from '../../components/common/Modal.jsx';
import InputField from '../../components/forms/InputField.jsx';
import SelectField from '../../components/forms/SelectField.jsx';
import { useApp } from '../../context/AppContext.jsx';

const ORG_ROLE_OPTIONS = [
  'Organisation Admin',
  'Case Oversight Lead',
  'Intake Coordinator',
];

export default function OrganisationAccounts() {
  const {
    orgAccounts,
    institutions,
    upsertOrgAccount,
    toggleOrgAccountStatus,
    deleteOrgAccount,
    showToast,
  } = useApp();

  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [showPw, setShowPw] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    institutionId: institutions[0]?.id || '',
    portalTitle: '',
    orgRole: ORG_ROLE_OPTIONS[0],
    passwordHint: '',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orgAccounts.filter(
      (a) =>
        !q ||
        a.fullName.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.institutionName.toLowerCase().includes(q) ||
        a.portalTitle.toLowerCase().includes(q)
    );
  }, [orgAccounts, query]);

  const openAdd = () => {
    const defaultInst = institutions.find((i) => i.active) || institutions[0];
    setEditing(null);
    setForm({
      fullName: '',
      email: '',
      phone: '',
      institutionId: defaultInst?.id || '',
      portalTitle: defaultInst
        ? `${defaultInst.shortName} - Organisation Portal`
        : '',
      orgRole: ORG_ROLE_OPTIONS[0],
      passwordHint: 'demo1234',
    });
    setShowPw(false);
    setError('');
    setModalOpen(true);
  };

  const openEdit = (acc) => {
    setEditing(acc);
    setForm({
      fullName: acc.fullName,
      email: acc.email,
      phone: acc.phone || '',
      institutionId: acc.institutionId,
      portalTitle: acc.portalTitle,
      orgRole: acc.orgRole || ORG_ROLE_OPTIONS[0],
      passwordHint: acc.passwordHint || 'demo1234',
    });
    setShowPw(false);
    setError('');
    setModalOpen(true);
  };

  const handleInstitutionChange = (nextInstId) => {
    const inst = institutions.find((i) => i.id === nextInstId);
    setForm((prev) => ({
      ...prev,
      institutionId: nextInstId,
      portalTitle:
        editing || !inst
          ? prev.portalTitle
          : `${inst.shortName} - Organisation Portal`,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (form.fullName.trim().length < 2) {
      setError('Account holder full name is required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (!form.institutionId) {
      setError('Please select a partner institution.');
      return;
    }
    if (!form.passwordHint || form.passwordHint.length < 4) {
      setError('Temporary demo password must be at least 4 characters.');
      return;
    }

    const duplicate = orgAccounts.some(
      (a) =>
        a.email.toLowerCase() === form.email.trim().toLowerCase() &&
        a.id !== editing?.id
    );
    if (duplicate) {
      setError('An organisation account with this email already exists.');
      return;
    }

    upsertOrgAccount({
      ...(editing || {}),
      ...form,
    });
    setModalOpen(false);
  };

  const handleCopyEmail = async (acc) => {
    try {
      await navigator.clipboard.writeText(acc.email);
      setCopiedId(acc.id);
      showToast(`Copied ${acc.email} to clipboard.`);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      showToast(`Login email: ${acc.email}`, 'info');
    }
  };

  return (
    <div className="dash-page">
      <PageHeader
        title="Organisation Accounts"
        subtitle="Create and manage login accounts for partner institutions to receive and review complaints in the Organisation Portal."
        badge="Mock Accounts"
        actions={
          <button
            type="button"
            className="btn btn-primary btn-nav"
            onClick={openAdd}
          >
            <UserPlus size={16} aria-hidden="true" />
            <span>Add Organisation Account</span>
          </button>
        }
      />

      <div className="callout callout--info">
        <Info size={18} aria-hidden="true" />
        <p>
          <strong>Connected Demo Access:</strong> Any active organisation
          account created here can immediately sign in on <code>/login</code>{' '}
          using its email and temporary demo password (stored locally in{' '}
          <code>localStorage</code>). In production, secure server-side
          invitations and password hashing will be handled by the FastAPI
          backend.
        </p>
      </div>

      <section className="surface-card">
        <div className="filter-bar">
          <div className="filter-search">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search officer name, email, or institution..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Account Holder</th>
                <th>Institution</th>
                <th>Portal Title</th>
                <th>Login Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((acc) => (
                <tr key={acc.id}>
                  <td>
                    <strong>{acc.fullName}</strong>
                    <div className="form-hint">{acc.phone || 'No phone'}</div>
                  </td>
                  <td>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Building2 size={15} style={{ color: '#087A3D', flexShrink: 0 }} aria-hidden="true" />
                      {acc.institutionName}
                    </span>
                  </td>
                  <td>{acc.portalTitle}</td>
                  <td>
                    <span className="td-mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      {acc.email}
                      <button
                        type="button"
                        className="btn-link-inline btn-link-muted"
                        title="Copy login email"
                        onClick={() => handleCopyEmail(acc)}
                      >
                        {copiedId === acc.id ? <Check size={13} /> : <Copy size={13} />}
                      </button>
                    </span>
                  </td>
                  <td>{acc.orgRole}</td>
                  <td>
                    <StatusBadge status={acc.status} />
                  </td>
                  <td className="td-actions">
                    <button
                      type="button"
                      className="btn-link-inline"
                      onClick={() => openEdit(acc)}
                    >
                      <Edit3 size={14} aria-hidden="true" /> Edit
                    </button>
                    <button
                      type="button"
                      className="btn-link-inline btn-link-muted"
                      onClick={() => toggleOrgAccountStatus(acc.id)}
                    >
                      <Power size={14} aria-hidden="true" />{' '}
                      {acc.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                    {acc.id !== 'org-acc-1' && (
                      <button
                        type="button"
                        className="btn-link-inline"
                        style={{ color: '#b42318' }}
                        onClick={() => deleteOrgAccount(acc.id)}
                      >
                        <Trash2 size={14} aria-hidden="true" /> Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="td-empty">
                    No organisation accounts match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        open={modalOpen}
        title={
          editing ? 'Edit Organisation Account' : 'Add Organisation Account'
        }
        subtitle="Provision a partner institution account for the Organisation Portal (demo)."
        onClose={() => setModalOpen(false)}
        maxWidth={580}
        footer={
          <>
            <button
              type="button"
              className="btn btn-outline-dark btn-nav"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="org-acc-form"
              className="btn btn-primary btn-nav"
            >
              {editing ? 'Save Changes' : 'Create Account'}
            </button>
          </>
        }
      >
        <form id="org-acc-form" onSubmit={handleSave} noValidate>
          <SelectField
            id="org-acc-inst"
            label="Partner Institution"
            required
            options={institutions.map((i) => ({
              value: i.id,
              label: i.name,
            }))}
            value={form.institutionId}
            onChange={(e) => handleInstitutionChange(e.target.value)}
          />

          <div className="form-grid-2">
            <InputField
              id="org-acc-name"
              label="Account Holder Full Name"
              required
              placeholder="e.g., Mercy Kalonga"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
            <InputField
              id="org-acc-phone"
              label="Phone Number"
              type="tel"
              placeholder="+265 999 000 000"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <div className="form-grid-2">
            <InputField
              id="org-acc-email"
              label="Work Email (Login ID)"
              type="email"
              required
              placeholder="officer@institution.demo.mw"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <SelectField
              id="org-acc-role"
              label="Organisation Role"
              options={ORG_ROLE_OPTIONS}
              value={form.orgRole}
              onChange={(e) => setForm({ ...form, orgRole: e.target.value })}
            />
          </div>

          <InputField
            id="org-acc-title"
            label="Portal Topbar Title"
            placeholder="e.g., Ombudsman - Organisation Portal"
            hint="Displayed in the white topbar when this organisation signs in."
            value={form.portalTitle}
            onChange={(e) => setForm({ ...form, portalTitle: e.target.value })}
          />

          <InputField
            id="org-acc-pw"
            label="Temporary Demo Password"
            type={showPw ? 'text' : 'password'}
            required
            hint="Mock demonstration credential only — never enter real passwords."
            value={form.passwordHint}
            onChange={(e) => setForm({ ...form, passwordHint: e.target.value })}
            rightSlot={
              <button
                type="button"
                className="pw-toggle"
                onClick={() => setShowPw((s) => !s)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
              >
                {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            }
          />

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
        </form>
      </Modal>
    </div>
  );
}
