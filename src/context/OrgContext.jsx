import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_ORG_PROFILE,
  INITIAL_ORG_STAFF,
  INITIAL_ORG_COMPLAINTS,
  INITIAL_ORG_NOTIFICATIONS,
} from '../data/mockOrgData.js';
import { useApp } from './AppContext.jsx';

const ORG_STORAGE_KEY = 'mpscp_org_demo_v1';
const OrgContext = createContext(null);

function loadOrgState() {
  try {
    const raw = localStorage.getItem(ORG_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function OrgProvider({ children }) {
  const { showToast } = useApp();
  const persisted = loadOrgState();

  const [orgProfile, setOrgProfile] = useState(
    persisted?.orgProfile || INITIAL_ORG_PROFILE
  );
  const [complaints, setComplaints] = useState(
    persisted?.complaints || INITIAL_ORG_COMPLAINTS
  );
  const [staff, setStaff] = useState(persisted?.staff || INITIAL_ORG_STAFF);
  const [orgNotifications, setOrgNotifications] = useState(
    persisted?.orgNotifications || INITIAL_ORG_NOTIFICATIONS
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        ORG_STORAGE_KEY,
        JSON.stringify({ orgProfile, complaints, staff, orgNotifications })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [orgProfile, complaints, staff, orgNotifications]);

  const updateComplaintStatus = useCallback(
    (id, status, actorName = 'John Chirwa') => {
      const nowStr = new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      setComplaints((prev) =>
        prev.map((c) => {
          if (c.id !== id) return c;
          return {
            ...c,
            status,
            messages: [
              ...c.messages,
              {
                id: `msg-${Date.now()}`,
                sender: 'system',
                author: actorName,
                time: nowStr,
                body: `Status updated to "${status}" (demonstration record).`,
              },
            ],
          };
        })
      );
      showToast(`${id} marked as "${status}".`);
    },
    [showToast]
  );

  const assignComplaintStaff = useCallback(
    (id, staffName) => {
      setComplaints((prev) =>
        prev.map((c) => (c.id === id ? { ...c, assignedTo: staffName } : c))
      );
      showToast(`${id} assigned to ${staffName}.`);
    },
    [showToast]
  );

  const sendCitizenResponse = useCallback(
    (id, body, author = 'John Chirwa', nextStatus) => {
      if (!body?.trim()) return;
      const nowStr = new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      setComplaints((prev) =>
        prev.map((c) => {
          if (c.id !== id) return c;
          return {
            ...c,
            status: nextStatus || c.status,
            messages: [
              ...c.messages,
              {
                id: `msg-${Date.now()}`,
                sender: 'org',
                author,
                time: nowStr,
                body: body.trim(),
              },
            ],
          };
        })
      );
      showToast(`Response recorded for ${id} (simulated).`);
    },
    [showToast]
  );

  const upsertStaff = useCallback(
    (member) => {
      if (member.id) {
        setStaff((prev) =>
          prev.map((s) => (s.id === member.id ? { ...s, ...member } : s))
        );
        showToast(`Staff member "${member.name}" updated.`);
      } else {
        const created = {
          ...member,
          id: `staff-${Date.now()}`,
          assignedCases: 0,
          status: 'Active',
          joined: new Date().toISOString().slice(0, 10),
        };
        setStaff((prev) => [created, ...prev]);
        showToast(`Staff member "${member.name}" added.`);
      }
    },
    [showToast]
  );

  const toggleStaffStatus = useCallback((id) => {
    setStaff((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: s.status === 'Active' ? 'Inactive' : 'Active' }
          : s
      )
    );
  }, []);

  const updateOrgProfile = useCallback(
    (updates) => {
      setOrgProfile((prev) => ({ ...prev, ...updates }));
      showToast('Organisation profile updated (demo).');
    },
    [showToast]
  );

  const markOrgNotifRead = useCallback((id) => {
    setOrgNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllOrgNotifsRead = useCallback(() => {
    setOrgNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All organisation notifications marked as read.');
  }, [showToast]);

  const resetOrgDemo = useCallback(() => {
    setOrgProfile(INITIAL_ORG_PROFILE);
    setComplaints(INITIAL_ORG_COMPLAINTS);
    setStaff(INITIAL_ORG_STAFF);
    setOrgNotifications(INITIAL_ORG_NOTIFICATIONS);
    showToast('Organisation demo data reset.');
  }, [showToast]);

  const unreadOrgCount = orgNotifications.filter((n) => !n.read).length;

  return (
    <OrgContext.Provider
      value={{
        orgProfile,
        complaints,
        staff,
        orgNotifications,
        unreadOrgCount,
        updateComplaintStatus,
        assignComplaintStaff,
        sendCitizenResponse,
        upsertStaff,
        toggleStaffStatus,
        updateOrgProfile,
        markOrgNotifRead,
        markAllOrgNotifsRead,
        resetOrgDemo,
      }}
    >
      {children}
    </OrgContext.Provider>
  );
}

export function useOrg() {
  const ctx = useContext(OrgContext);
  if (!ctx) {
    throw new Error('useOrg must be used within an OrgProvider');
  }
  return ctx;
}
