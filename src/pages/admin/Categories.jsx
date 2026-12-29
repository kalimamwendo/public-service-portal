import { useState } from 'react';
import { Plus, Edit3, Power } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import Modal from '../../components/common/Modal.jsx';
import InputField from '../../components/forms/InputField.jsx';
import TextArea from '../../components/forms/TextArea.jsx';
import SelectField from '../../components/forms/SelectField.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function Categories() {
  const { categories, institutions, upsertCategory, toggleCategoryActive } =
    useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    defaultInstitutionId: '',
  });
  const [error, setError] = useState('');

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: '',
      description: '',
      defaultInstitutionId: institutions[0]?.id || '',
    });
    setError('');
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({
      name: cat.name,
      description: cat.description,
      defaultInstitutionId: cat.defaultInstitutionId || '',
    });
    setError('');
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Category name is required.');
      return;
    }
    upsertCategory({
      ...(editing || {}),
      name: form.name.trim(),
      description: form.description.trim(),
      defaultInstitutionId: form.defaultInstitutionId,
    });
    setModalOpen(false);
  };

  return (
    <div className="dash-page">
      <PageHeader
        title="Complaint Categories"
        subtitle="Manage taxonomy categories used for AI-assisted routing and review."
        actions={
          <button
            type="button"
            className="btn btn-primary btn-nav"
            onClick={openAdd}
          >
            <Plus size={16} aria-hidden="true" />
            <span>Add Category</span>
          </button>
        }
      />

      <section className="surface-card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Category Name</th>
                <th>Description</th>
                <th>Default Institution</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => {
                const inst = institutions.find(
                  (i) => i.id === cat.defaultInstitutionId
                );
                return (
                  <tr key={cat.id}>
                    <td>
                      <strong>{cat.name}</strong>
                    </td>
                    <td className="td-wrap">{cat.description}</td>
                    <td>{inst?.shortName || 'Unassigned'}</td>
                    <td>
                      <StatusBadge status={cat.active ? 'Active' : 'Inactive'} />
                    </td>
                    <td className="td-actions">
                      <button
                        type="button"
                        className="btn-link-inline"
                        onClick={() => openEdit(cat)}
                      >
                        <Edit3 size={14} aria-hidden="true" /> Edit
                      </button>
                      <button
                        type="button"
                        className="btn-link-inline btn-link-muted"
                        onClick={() => toggleCategoryActive(cat.id)}
                      >
                        <Power size={14} aria-hidden="true" />{' '}
                        {cat.active ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        open={modalOpen}
        title={editing ? 'Edit Category' : 'Add Complaint Category'}
        onClose={() => setModalOpen(false)}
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
              form="cat-form"
              className="btn btn-primary btn-nav"
            >
              Save Category
            </button>
          </>
        }
      >
        <form id="cat-form" onSubmit={handleSave}>
          <InputField
            id="cat-name"
            label="Category Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={error}
          />
          <TextArea
            id="cat-desc"
            label="Description"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <SelectField
            id="cat-inst"
            label="Default Recommended Institution"
            options={institutions.map((i) => ({ value: i.id, label: i.name }))}
            value={form.defaultInstitutionId}
            onChange={(e) =>
              setForm({ ...form, defaultInstitutionId: e.target.value })
            }
          />
        </form>
      </Modal>
    </div>
  );
}
