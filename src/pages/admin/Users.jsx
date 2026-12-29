import { Power } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function Users() {
  const { users, toggleUserStatus } = useApp();

  return (
    <div className="dash-page">
      <PageHeader
        title="User Management"
        subtitle="View demonstration citizen and administrator accounts."
        badge="Mock Accounts"
      />

      <section className="surface-card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>
                    <strong>{u.name}</strong>
                  </td>
                  <td>{u.email}</td>
                  <td>{u.phone}</td>
                  <td>
                    <StatusBadge
                      status={u.role}
                      label={u.role === 'admin' ? 'Administrator' : 'Citizen'}
                    />
                  </td>
                  <td>{u.joined}</td>
                  <td>
                    <StatusBadge status={u.status} />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn-link-inline btn-link-muted"
                      onClick={() => toggleUserStatus(u.id)}
                    >
                      <Power size={14} aria-hidden="true" />{' '}
                      {u.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
