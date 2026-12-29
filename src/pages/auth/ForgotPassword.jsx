import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, ArrowLeft } from 'lucide-react';
import Logo from '../../components/Logo.jsx';
import InputField from '../../components/forms/InputField.jsx';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid registered email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="auth-card">
      <div className="auth-card-head">
        <Logo size={42} />
        <h2>Reset Password</h2>
        <p>
          Enter your registered email address to request a simulated password
          reset link.
        </p>
      </div>

      {sent ? (
        <div className="form-success-state">
          <div className="success-circle" aria-hidden="true">
            <CheckCircle2 size={32} />
          </div>
          <h3>Reset Request Simulated</h3>
          <p>
            If <strong>{email}</strong> matches an account, a password reset
            link would be sent when email services are integrated.
          </p>
          <Link to="/login" className="btn btn-primary btn-block auth-submit">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>Back to Sign In</span>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <InputField
            id="forgot-email"
            label="Email Address"
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
          />
          <button type="submit" className="btn btn-primary btn-block auth-submit">
            <Mail size={18} aria-hidden="true" />
            <span>Send Reset Link</span>
          </button>
        </form>
      )}

      <p className="auth-switch">
        Remembered your password?{' '}
        <Link to="/login" className="auth-inline-link">
          Sign In
        </Link>
      </p>
    </div>
  );
}
