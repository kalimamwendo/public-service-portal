import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, LogIn, ShieldCheck, User, Building2, Info } from 'lucide-react';
import Logo from '../../components/Logo.jsx';
import InputField from '../../components/forms/InputField.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function Login() {
  const { login, loginAsDemo } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  const redirectTo = location.state?.from;
  const redirectReason = location.state?.reason;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Please enter your password (minimum 4 characters in demo mode).');
      return;
    }

    const res = login({ email, password });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    if (res.user.role === 'admin') {
      navigate('/admin/dashboard', { replace: true });
    } else if (res.user.role === 'organisation') {
      navigate('/org/dashboard', { replace: true });
    } else {
      navigate(redirectTo || '/dashboard', { replace: true });
    }
  };

  const handleQuickDemo = (role) => {
    loginAsDemo(role);
    if (role === 'admin') {
      navigate('/admin/dashboard', { replace: true });
    } else if (role === 'organisation') {
      navigate('/org/dashboard', { replace: true });
    } else {
      navigate(redirectTo || '/dashboard', { replace: true });
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-card-head">
        <Logo size={42} />
        <h2>Sign In</h2>
        <p>Access your Malawi Public Service Complaint Portal account.</p>
      </div>

      {redirectReason && (
        <div className="callout callout--info auth-callout">
          <Info size={16} aria-hidden="true" />
          <p>{redirectReason}</p>
        </div>
      )}

      {error && (
        <div className="callout callout--error auth-callout" role="alert">
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <InputField
          id="login-email"
          label="Email Address"
          type="email"
          required
          autoComplete="email"
          placeholder="citizen@demo.portal.mw"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <InputField
          id="login-password"
          label="Password"
          type={showPw ? 'text' : 'password'}
          required
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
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

        <div className="auth-row-between">
          <label className="check-label">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span>Remember me</span>
          </label>
          <Link to="/forgot-password" className="auth-inline-link">
            Forgot password?
          </Link>
        </div>

        <button type="submit" className="btn btn-primary btn-block auth-submit">
          <LogIn size={18} aria-hidden="true" />
          <span>Sign In</span>
        </button>
      </form>

      <div className="demo-access-box">
        <span className="demo-access-label">
          Mock Prototype — Quick Demo Access
        </span>
        <div className="demo-access-grid demo-access-grid--3">
          <button
            type="button"
            className="btn btn-outline-green demo-access-btn"
            onClick={() => handleQuickDemo('citizen')}
          >
            <User size={15} aria-hidden="true" />
            <span>Citizen</span>
          </button>
          <button
            type="button"
            className="btn btn-outline-green demo-access-btn"
            onClick={() => handleQuickDemo('organisation')}
          >
            <Building2 size={15} aria-hidden="true" />
            <span>Org (ACB)</span>
          </button>
          <button
            type="button"
            className="btn btn-outline-dark demo-access-btn"
            onClick={() => handleQuickDemo('admin')}
          >
            <ShieldCheck size={15} aria-hidden="true" />
            <span>Admin</span>
          </button>
        </div>
      </div>

      <p className="auth-switch">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="auth-inline-link">
          Create an account
        </Link>
      </p>
    </div>
  );
}
