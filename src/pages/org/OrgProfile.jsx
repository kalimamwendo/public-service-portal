import { useState } from 'react';
import { Landmark, BadgeCheck, Save } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import InputField from '../../components/forms/InputField.jsx';
import TextArea from '../../components/forms/TextArea.jsx';
import { useOrg } from '../../context/OrgContext.jsx';

export default function OrgProfile() {
  const { orgProfile, updateOrgProfile } = useOrg();
  const [form, setForm] = useState({
    name: orgProfile.name,
    portalTitle: orgProfile.portalTitle,
    description: orgProfile.description,
    mandate: orgProfile.mandate,
    website: orgProfile.website,
    email: orgProfile.email,
    phone: orgProfile.phone,
    address: orgProfile.address,
  });

  const handleSave = (e) => {
    e.preventDefault();
    updateOrgProfile(form);
  };

  return (
    <div className="dash-page">
      <PageHeader
        title="Organisation Profile"
        subtitle="Review and update placeholder details for your verified organisation portal."
        badge="Placeholder Contacts"
      />

      <section className="surface-card profile-card" style={{ maxWidth: 860 }}>
        <div className="profile-header">
          <div className="inst-badge-lg" aria-hidden="true">
            <Landmark size={30} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h2 style={{ margin: 0 }}>{orgProfile.name}</h2>
              {orgProfile.verified && (
                <BadgeCheck size={20} className="org-verified-icon" />
              )}
            </div>
            <p>{orgProfile.portalTitle}</p>
            <div className="inst-chip-row">
              {orgProfile.categories.map((cat) => (
                <span key={cat} className="category-chip">
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </div>

        <form onSubmit={handleSave}>
          <div className="form-grid-2">
            <InputField
              id="org-name"
              label="Organisation Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <InputField
              id="org-title"
              label="Topbar Portal Title"
              value={form.portalTitle}
              onChange={(e) => setForm({ ...form, portalTitle: e.target.value })}
            />
          </div>
          <TextArea
            id="org-desc"
            label="Description"
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <TextArea
            id="org-mandate"
            label="Official Mandate"
            rows={2}
            value={form.mandate}
            onChange={(e) => setForm({ ...form, mandate: e.target.value })}
          />
          <div className="form-grid-2">
            <InputField
              id="org-web"
              label="Website (Placeholder)"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
            <InputField
              id="org-email"
              label="Intake Email (Placeholder)"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div className="form-grid-2">
            <InputField
              id="org-phone"
              label="Phone (Placeholder)"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <InputField
              id="org-addr"
              label="Office Address (Placeholder)"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-nav">
            <Save size={16} aria-hidden="true" />
            <span>Save Organisation Profile</span>
          </button>
        </form>
      </section>
    </div>
  );
}
