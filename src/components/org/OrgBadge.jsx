const CATEGORY_CLASS = {
  Corruption: 'org-pill--green',
  'Service Delivery': 'org-pill--blue',
  Maladministration: 'org-pill--amber',
  'Human Rights': 'org-pill--purple',
  'Public Utilities': 'org-pill--purple',
  Other: 'org-pill--gray',
};

const STATUS_CLASS = {
  'In Progress': 'org-pill--blue',
  'Under Review': 'org-pill--amber',
  'Awaiting Citizen Response': 'org-pill--purple',
  Resolved: 'org-pill--green',
};

export function OrgCategoryPill({ category }) {
  return (
    <span className={`org-pill ${CATEGORY_CLASS[category] || 'org-pill--gray'}`}>
      {category}
    </span>
  );
}

export function OrgStatusPill({ status }) {
  return (
    <span className={`org-pill ${STATUS_CLASS[status] || 'org-pill--gray'}`}>
      {status}
    </span>
  );
}
