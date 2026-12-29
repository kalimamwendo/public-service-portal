import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ role = 'citizen', children }) {
  const { isAuthenticated, isAdmin, isOrg } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname,
          reason:
            role === 'admin'
              ? 'Please sign in with an administrator demo account to access the Admin Portal.'
              : role === 'organisation'
              ? 'Please sign in with an organisation demo account to access the Organisation Portal.'
              : 'Please sign in or create an account to continue.',
        }}
      />
    );
  }

  if (role === 'admin' && !isAdmin) {
    return <Navigate to={isOrg ? '/org/dashboard' : '/dashboard'} replace />;
  }

  if (role === 'organisation' && !isOrg && !isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
