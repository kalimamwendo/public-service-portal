import { useState } from 'react';
import { Plus, Edit3, Power } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import Modal from '../../components/common/Modal.jsx';
import InputField from '../../components/forms/InputField.jsx';
import SelectField from '../../components/forms/SelectField.jsx';
import { useOrg } from '../../context/OrgContext.jsx';

const STAFF_ROLES = [
  'Organisation Admin',
  'Senior Case Reviewer',
  'Investigations Officer',
  'Citizen Liaison Officer',
  'Intake Analyst',
];

export default function OrgStaff() {
  const { staff, upsertStaff, toggleStaffStatus } = useOrg();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    role: STAFF_ROLES[1],
    department: '',
  });
  const [error, setError] = useState('');

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: '',
      email: '',
      role: STAFF_ROLES[1],
      department: 'Intake & Triage',
    });
    setError('');
    setModalOpen(true);
  };

  const openEdit = (member) => {
    setEditing(member);
    setForm({
      name: member.name,
      email: member.email,
      role: member.role,
      department: member.department,
    });
    setError('');
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError('Full name and email address are required.');
      return;
    }
    upsertStaff({ ...(editing || {}), ...form });
    setModalOpen(false);
  };

  return (
    <div className="dash-page">
      <PageHeader
        title="Staff Management"
        subtitle="Manage case officers, reviewers, and intake analysts assigned to your organisation portal."
        badge="Mock Roster"
        actions={
          <button
            type="button"
            className="btn btn-primary btn-nav"
            onClick={openAdd}
          >
            <Plus size={16} aria-hidden="true" />
            <span>Add Staff Member</span>
          </button>
        }
      />

      <section className="surface-card">
        <div className="table-wrap">
          <table className="org-table">
            <thead>
              <tr>
                <th>Staff Member</th>
                <th>Email</th>
                <th>Role</th>
                <th>Department</th>
                <th>Assigned Cases</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {staff.map((m) => (
                <tr key={m.id}>
                  <td>
                    <strong>{m.name}</strong>
                  </td>
                  <td>{m.email}</td>
                  <td>{m.role}</td>
                  <td>{m.department}</td>
                  <td>{m.assignedCases}</td>
                  <td>
                    <StatusBadge status={m.status} />
                  </td>
                  <td className="td-actions">
                    <button
                      type="button"
                      className="btn-link-inline"
                      onClick={() => openEdit(m)}
                    >
                      <Edit3 size={14} aria-hidden="true" /> Edit
                    </button>
                    <button
                      type="button"
                      className="btn-link-inline btn-link-muted"
                      onClick={() => toggleStaffStatus(m.id)}
                    >
                      <Power size={14} aria-hidden="true" />{' '}
                      {m.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        open={modalOpen}
        title={editing ? 'Edit Staff Member' : 'Add Staff Member'}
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
              form="staff-form"
              className="btn btn-primary btn-nav"
            >
              Save Staff
            </button>
          </>
        }
      >
        <form id="staff-form" onSubmit={handleSave}>
          <InputField
            id="st-name"
            label="Full Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <InputField
            id="st-email"
            label="Work Email (Demo)"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <div className="form-grid-2">
            <SelectField
              id="st-role"
              label="Role"
              options={STAFF_ROLES}
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
            <InputField
              id="st-dept"
              label="Department"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
            />
          </div>
          {error && <p className="form-error">{error}</p>}
        </form>
      </Modal>
    </div>
  );
}
