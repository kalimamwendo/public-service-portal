import { Link, Outlet } from 'react-router-dom';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import Logo from '../components/Logo.jsx';

export default function AuthLayout() {
  return (
    <div className="auth-shell">
      <aside className="auth-aside" aria-hidden="false">
        <Link to="/" className="auth-aside-brand">
          <Logo variant="light" size={44} />
          <span>
            Malawi Public Service
            <br />
            Complaint Portal
          </span>
        </Link>

        <div className="auth-aside-body">
          <h1>Speak Up. Find the Right Institution.</h1>
          <p>
            Describe public service challenges in plain language. Our AI-assisted
            prototype guides you toward the relevant oversight or service body in
            Malawi.
          </p>

          <ul className="auth-aside-list">
            <li>
              <ShieldCheck size={18} aria-hidden="true" />
              <span>AI guidance is advisory — never replaces official review</span>
            </li>
            <li>
              <ShieldCheck size={18} aria-hidden="true" />
              <span>Clear consent notices before external referral steps</span>
            </li>
            <li>
              <ShieldCheck size={18} aria-hidden="true" />
              <span>Track platform referral records in one place</span>
            </li>
          </ul>
        </div>

        <p className="auth-aside-footnote">
          Frontend demonstration prototype — mock authentication only. Do not
          enter real sensitive passwords or personal records.
        </p>
      </aside>

      <main className="auth-main">
        <div className="auth-topbar">
          <Link to="/" className="auth-back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
        <div className="auth-card-wrap">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
