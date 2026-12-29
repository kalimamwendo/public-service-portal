import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit3, Power, ExternalLink, Building2, UserPlus } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import Modal from '../../components/common/Modal.jsx';
import InputField from '../../components/forms/InputField.jsx';
import TextArea from '../../components/forms/TextArea.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function Institutions() {
  const { institutions, categories, upsertInstitution, toggleInstitutionActive } =
    useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    shortName: '',
    description: '',
    mandate: '',
    website: '',
    contactPlaceholder: '',
  });
  const [error, setError] = useState('');

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: '',
      shortName: '',
      description: '',
      mandate: '',
      website: '',
      contactPlaceholder: 'Pending verification before launch.',
    });
    setError('');
    setModalOpen(true);
  };

  const openEdit = (inst) => {
    setEditing(inst);
    setForm({
      name: inst.name,
      shortName: inst.shortName || '',
      description: inst.description || '',
      mandate: inst.mandate || '',
      website: inst.website || '',
      contactPlaceholder: inst.contactPlaceholder || '',
    });
    setError('');
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Institution name is required.');
      return;
    }
    upsertInstitution({
      ...(editing || {}),
      ...form,
      name: form.name.trim(),
      shortName: form.shortName.trim() || form.name.trim(),
    });
    setModalOpen(false);
  };

  return (
    <div className="dash-page">
      <PageHeader
        title="Institution Management"
        subtitle="Maintain the directory of destination institutions, mandates, and placeholder reporting channels."
        badge="Unverified Placeholders Marked"
        actions={
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link
              to="/admin/organisations"
              className="btn btn-outline-green btn-nav"
            >
              <UserPlus size={16} aria-hidden="true" />
              <span>Manage Org Accounts</span>
            </Link>
            <button
              type="button"
              className="btn btn-primary btn-nav"
              onClick={openAdd}
            >
              <Plus size={16} aria-hidden="true" />
              <span>Add Institution</span>
            </button>
          </div>
        }
      />

      <div className="inst-dir-grid">
        {institutions.map((inst) => {
          const handled = categories
            .filter((c) => inst.categoryIds?.includes(c.id))
            .map((c) => c.name);
          return (
            <article key={inst.id} className="surface-card inst-dir-card">
              <div className="inst-dir-head">
                <div className="inst-dir-title-wrap">
                  <div className="inst-dir-icon" aria-hidden="true">
                    <Building2 size={20} />
                  </div>
                  <div>
                    <h3>{inst.name}</h3>
                    <StatusBadge status={inst.active ? 'Active' : 'Inactive'} />
                  </div>
                </div>
                <div className="inst-dir-actions">
                  <button
                    type="button"
                    className="btn-icon-sm"
                    title="Edit institution"
                    onClick={() => openEdit(inst)}
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    type="button"
                    className="btn-icon-sm"
                    title={inst.active ? 'Deactivate' : 'Activate'}
                    onClick={() => toggleInstitutionActive(inst.id)}
                  >
                    <Power size={15} />
                  </button>
                </div>
              </div>

              <p className="inst-dir-desc">{inst.description}</p>
              <div className="inst-dir-meta">
                <strong>Mandate:</strong> {inst.mandate}
              </div>

              {handled.length > 0 && (
                <div className="inst-chip-row">
                  {handled.map((h) => (
                    <span key={h} className="category-chip">
                      {h}
                    </span>
                  ))}
                </div>
              )}

              <div className="inst-dir-foot">
                <a
                  href={inst.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-action-link"
                >
                  {inst.website} <ExternalLink size={12} aria-hidden="true" />
                </a>
                <span className="inst-unverified">
                  {inst.contactPlaceholder}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      <Modal
        open={modalOpen}
        title={editing ? 'Edit Institution' : 'Add Institution'}
        onClose={() => setModalOpen(false)}
        maxWidth={600}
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
              form="inst-form"
              className="btn btn-primary btn-nav"
            >
              Save Institution
            </button>
          </>
        }
      >
        <form id="inst-form" onSubmit={handleSave}>
          <div className="form-grid-2">
            <InputField
              id="inst-name"
              label="Institution Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              error={error}
            />
            <InputField
              id="inst-short"
              label="Short Name"
              value={form.shortName}
              onChange={(e) => setForm({ ...form, shortName: e.target.value })}
            />
          </div>
          <TextArea
            id="inst-desc"
            label="Description"
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <TextArea
            id="inst-mandate"
            label="Mandate"
            rows={2}
            value={form.mandate}
            onChange={(e) => setForm({ ...form, mandate: e.target.value })}
          />
          <InputField
            id="inst-web"
            label="Official Website (placeholder)"
            placeholder="https://..."
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
          <InputField
            id="inst-contact"
            label="Contact Information / Placeholder Note"
            value={form.contactPlaceholder}
            onChange={(e) =>
              setForm({ ...form, contactPlaceholder: e.target.value })
            }
          />
        </form>
      </Modal>
    </div>
  );
}
