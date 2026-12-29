const STATUS_TONE = {
  'Submitted to Platform': 'info',
  'Under Classification Review': 'warning',
  'Referral Recommended': 'green',
  'Awaiting Citizen Submission': 'amber',
  'Referred Through Authorised Integration': 'teal',
  'Institution Acknowledged': 'success',
  'Update Available': 'info',
  Active: 'success',
  Inactive: 'neutral',
  citizen: 'info',
  admin: 'green',
};

export default function StatusBadge({ status, label }) {
  const tone = STATUS_TONE[status] || 'neutral';
  return (
    <span className={`status-badge status-badge--${tone}`}>
      <span className="status-dot" aria-hidden="true" />
      <span>{label || status}</span>
    </span>
  );
}
