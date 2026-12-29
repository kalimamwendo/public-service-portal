import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import Logo from '../../components/Logo.jsx';
import InputField from '../../components/forms/InputField.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      next.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      next.phone = 'Phone number is required.';
    }
    if (form.password.length < 8) {
      next.password = 'Password must be at least 8 characters long.';
    } else if (!/[A-Za-z]/.test(form.password) || !/\d/.test(form.password)) {
      next.password = 'Include at least one letter and one number.';
    }
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    if (!form.acceptTerms) {
      next.acceptTerms = 'Please accept the Terms of Use and Privacy Notice.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const res = register(form);
    if (res.ok) {
      navigate('/dashboard', { replace: true });
    }
  };

  return (
    <div className="auth-card auth-card--wide">
      <div className="auth-card-head">
        <Logo size={42} />
        <h2>Create Account</h2>
        <p>Register to submit reports and track referral guidance.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <InputField
          id="reg-name"
          label="Full Name"
          required
          placeholder="e.g., Chisomo Banda"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          error={errors.fullName}
        />

        <div className="form-grid-2">
          <InputField
            id="reg-email"
            label="Email Address"
            type="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
          />
          <InputField
            id="reg-phone"
            label="Phone Number"
            type="tel"
            required
            placeholder="+265 999 000 000"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            error={errors.phone}
          />
        </div>

        <div className="form-grid-2">
          <InputField
            id="reg-password"
            label="Password"
            type={showPw ? 'text' : 'password'}
            required
            placeholder="Min. 8 characters"
            hint="Use at least 8 characters with letters & numbers."
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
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
          <InputField
            id="reg-confirm"
            label="Confirm Password"
            type={showPw ? 'text' : 'password'}
            required
            placeholder="Repeat password"
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
            error={errors.confirmPassword}
          />
        </div>

        <div className="form-field">
          <label className="check-label">
            <input
              type="checkbox"
              checked={form.acceptTerms}
              onChange={(e) =>
                setForm({ ...form, acceptTerms: e.target.checked })
              }
            />
            <span>
              I accept the{' '}
              <Link to="/about#terms" className="auth-inline-link">
                Terms of Use
              </Link>{' '}
              and{' '}
              <Link to="/about#privacy" className="auth-inline-link">
                Privacy Notice
              </Link>
              .
            </span>
          </label>
          {errors.acceptTerms && (
            <p className="form-error" role="alert">
              {errors.acceptTerms}
            </p>
          )}
        </div>

        <button type="submit" className="btn btn-primary btn-block auth-submit">
          <UserPlus size={18} aria-hidden="true" />
          <span>Create Account</span>
        </button>
      </form>

      <p className="auth-switch">
        Already have an account?{' '}
        <Link to="/login" className="auth-inline-link">
          Sign In
        </Link>
      </p>
    </div>
  );
}
