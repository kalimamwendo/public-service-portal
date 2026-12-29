import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { INITIAL_USERS, INITIAL_ORG_ACCOUNTS } from '../data/mockReports.js';

const AUTH_STORAGE_KEY = 'mpscp_demo_auth_v1';
const APP_STORAGE_KEY = 'mpscp_demo_data_v1';

const DEMO_ORG_USER = {
  id: 'org-acc-1',
  name: 'John Chirwa',
  email: 'org@demo.portal.mw',
  phone: '+265 990 000 400',
  role: 'organisation',
  orgName: 'Anti-Corruption Bureau (ACB)',
  portalTitle: 'ACB - Organisation Portal',
  status: 'Active',
  joined: '2025-11-10',
};

function getAllOrgAccounts() {
  try {
    const raw = localStorage.getItem(APP_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed?.orgAccounts)) return parsed.orgAccounts;
  } catch {
    // ignore storage errors
  }
  return INITIAL_ORG_ACCOUNTS;
}

const AuthContext = createContext(null);

/**
 * Mock authentication context for frontend demonstration ONLY.
 * Replace login/register/logout methods with FastAPI JWT/session API calls later.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // ignore storage quota errors
    }
  }, [user]);

  const login = useCallback(({ email, password, roleHint }) => {
    const normalized = (email || '').trim().toLowerCase();
    if (!normalized || !password) {
      return { ok: false, error: 'Please enter both your email address and password.' };
    }

    // Check admin-created organisation accounts stored in demo state
    const orgMatch = getAllOrgAccounts().find(
      (a) => a.email.toLowerCase() === normalized
    );
    if (orgMatch) {
      if (orgMatch.status === 'Inactive') {
        return {
          ok: false,
          error:
            'This organisation account is currently deactivated. Contact a portal administrator.',
        };
      }
      const sessionUser = {
        id: orgMatch.id,
        name: orgMatch.fullName,
        email: orgMatch.email,
        phone: orgMatch.phone,
        role: 'organisation',
        orgName: orgMatch.institutionName,
        portalTitle: orgMatch.portalTitle,
        status: orgMatch.status,
        joined: orgMatch.createdDate,
      };
      setUser(sessionUser);
      return { ok: true, user: sessionUser };
    }

    const demoMatch = [...INITIAL_USERS, DEMO_ORG_USER].find(
      (u) => u.email.toLowerCase() === normalized
    );
    if (demoMatch) {
      setUser({ ...demoMatch });
      return { ok: true, user: demoMatch };
    }

    // Flexible mock login for any valid email format during prototype testing
    const assignedRole =
      roleHint === 'admin' || normalized.includes('admin')
        ? 'admin'
        : roleHint === 'organisation' || normalized.includes('org')
        ? 'organisation'
        : 'citizen';
    const nameFromEmail = normalized
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    const mockUser = {
      id: assignedRole === 'admin' ? 'user-admin-1' : 'user-citizen-1',
      name: nameFromEmail || (assignedRole === 'admin' ? 'Portal Administrator' : 'Demo Citizen'),
      email: normalized,
      phone: '+265 999 000 100',
      role: assignedRole,
      status: 'Active',
      joined: new Date().toISOString().slice(0, 10),
    };
    setUser(mockUser);
    return { ok: true, user: mockUser };
  }, []);

  const loginAsDemo = useCallback((role = 'citizen') => {
    if (role === 'organisation') {
      setUser({ ...DEMO_ORG_USER });
      return DEMO_ORG_USER;
    }
    const target =
      INITIAL_USERS.find((u) => u.role === role) || INITIAL_USERS[0];
    setUser({ ...target });
    return target;
  }, []);

  const register = useCallback(({ fullName, email, phone, password }) => {
    if (!fullName?.trim() || !email?.trim() || !password) {
      return { ok: false, error: 'Please complete all required fields.' };
    }
    const newUser = {
      id: `user-citizen-${Date.now()}`,
      name: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || '+265 999 000 000',
      role: 'citizen',
      status: 'Active',
      joined: new Date().toISOString().slice(0, 10),
    };
    setUser(newUser);
    return { ok: true, user: newUser };
  }, []);

  const updateProfile = useCallback((updates) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        isOrg: user?.role === 'organisation',
        login,
        loginAsDemo,
        register,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
