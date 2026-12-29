import { useState, useRef } from 'react';
import { Save, User, Camera, Trash2 } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import InputField from '../../components/forms/InputField.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useApp();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    avatarUrl: user?.avatarUrl || '',
  });
  const [errors, setErrors] = useState({});

  const initials = (form.name || 'User')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file.', 'warning');
      return;
    }
    if (file.size > 1024 * 1024) {
      showToast('Please choose an image smaller than 1 MB for demo storage.', 'warning');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, avatarUrl: String(reader.result || '') }));
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    setErrors(next);
    if (Object.keys(next).length) return;
    updateProfile({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      avatarUrl: form.avatarUrl,
    });
    showToast('Profile changes saved locally (demo).');
  };

  return (
    <div className="dash-page">
      <PageHeader
        title="My Profile"
        subtitle="Manage your demonstration account details."
      />

      <section className="surface-card profile-card">
        <div className="profile-header">
          <div className="profile-avatar-lg" aria-hidden="true" style={{ overflow: 'hidden' }}>
            {form.avatarUrl ? (
              <img
                src={form.avatarUrl}
                alt="Profile avatar preview"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              initials || <User size={30} />
            )}
          </div>
          <div>
            <h2>{user?.name}</h2>
            <p>{user?.email}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <span className="demo-pill">Role: {user?.role || 'citizen'}</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handleAvatarChange}
              />
              <button
                type="button"
                className="btn btn-outline-green btn-sz-sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera size={14} aria-hidden="true" />
                <span>Upload Avatar</span>
              </button>
              {form.avatarUrl && (
                <button
                  type="button"
                  className="btn btn-outline-dark btn-sz-sm"
                  onClick={() => setForm((prev) => ({ ...prev, avatarUrl: '' }))}
                >
                  <Trash2 size={14} aria-hidden="true" />
                  <span>Remove</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="profile-form" noValidate>
          <InputField
            id="profile-name"
            label="Full Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={errors.name}
          />
          <div className="form-grid-2">
            <InputField
              id="profile-email"
              label="Email Address"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
            />
            <InputField
              id="profile-phone"
              label="Phone Number"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <div className="form-submit-row">
            <button type="submit" className="btn btn-primary btn-nav">
              <Save size={16} aria-hidden="true" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
