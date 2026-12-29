import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { INITIAL_CATEGORIES } from '../data/mockCategories.js';
import { INITIAL_INSTITUTIONS } from '../data/mockInstitutions.js';
import {
  INITIAL_REPORTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_USERS,
  INITIAL_ORG_ACCOUNTS,
  simulateClassification,
} from '../data/mockReports.js';

const APP_STORAGE_KEY = 'mpscp_demo_data_v1';

const AppContext = createContext(null);

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(APP_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function AppProvider({ children }) {
  const persisted = loadPersistedState();

  const [reports, setReports] = useState(persisted?.reports || INITIAL_REPORTS);
  const [institutions, setInstitutions] = useState(
    persisted?.institutions || INITIAL_INSTITUTIONS
  );
  const [categories, setCategories] = useState(
    persisted?.categories || INITIAL_CATEGORIES
  );
  const [notifications, setNotifications] = useState(
    persisted?.notifications || INITIAL_NOTIFICATIONS
  );
  const [users, setUsers] = useState(persisted?.users || INITIAL_USERS);
  const [orgAccounts, setOrgAccounts] = useState(
    persisted?.orgAccounts || INITIAL_ORG_ACCOUNTS
  );
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        APP_STORAGE_KEY,
        JSON.stringify({
          reports,
          institutions,
          categories,
          notifications,
          users,
          orgAccounts,
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [reports, institutions, categories, notifications, users, orgAccounts]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  const clearToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const createReport = useCallback(
    (formData, currentUser) => {
      const id = `MPS-2026-${Math.floor(1100 + Math.random() * 8800)}`;
      const now = new Date();
      const dateStr = now.toISOString().slice(0, 10);
      const timeStr = `${dateStr} ${now.toTimeString().slice(0, 5)}`;

      const aiResult = simulateClassification(
        formData.description,
        formData.sector,
        categories,
        institutions
      );

      const newReport = {
        id,
        userId: currentUser?.id || 'user-citizen-1',
        citizenName: currentUser?.name || 'Demo Citizen',
        description: formData.description.trim(),
        sector: formData.sector,
        location: formData.location.trim(),
        incidentDate: formData.incidentDate || dateStr,
        submittedDate: dateStr,
        evidenceFiles: formData.evidenceFiles || [],
        privacyPreference: formData.privacyPreference || 'identified',
        consentGiven: Boolean(formData.consentGiven),
        ...aiResult,
        referralMethod: aiResult.needsHumanReview
          ? 'Pending Reviewer Confirmation'
          : 'Citizen-Submitted Official Channel (Guidance Provided)',
        referralDate: aiResult.needsHumanReview ? null : dateStr,
        status: aiResult.needsHumanReview
          ? 'Under Classification Review'
          : 'Referral Recommended',
        timeline: [
          {
            id: `t-${Date.now()}-1`,
            type: 'platform',
            title: 'Submitted to Platform',
            date: timeStr,
            note: 'Report saved successfully in this frontend demonstration.',
          },
          {
            id: `t-${Date.now()}-2`,
            type: 'platform',
            title: aiResult.needsHumanReview
              ? 'Flagged for Human Classification Review'
              : 'AI Classification Completed (Demo)',
            date: timeStr,
            note: `Sample primary category: ${aiResult.primaryCategory} (${aiResult.confidence}% demo confidence).`,
          },
        ],
      };

      setReports((prev) => [newReport, ...prev]);
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          title: 'Report Submitted Successfully',
          message: `Your report ${id} has been submitted and processed by the simulated AI classifier.`,
          date: timeStr,
          read: false,
          reportId: id,
        },
        ...prev,
      ]);

      return newReport;
    },
    [categories, institutions]
  );

  const confirmReferralGuidance = useCallback((reportId) => {
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10);
    const timeStr = `${dateStr} ${now.toTimeString().slice(0, 5)}`;

    setReports((prev) =>
      prev.map((r) => {
        if (r.id !== reportId) return r;
        const updatedTimeline = [
          ...r.timeline,
          {
            id: `t-${Date.now()}`,
            type: 'platform',
            title: 'Referral Guidance Ready',
            date: timeStr,
            note: `Citizen viewed guidance for ${r.recommendedInstitution}. Direct submission on official channel required.`,
          },
        ];
        return {
          ...r,
          status:
            r.status === 'Under Classification Review'
              ? r.status
              : 'Awaiting Citizen Submission',
          referralDate: r.referralDate || dateStr,
          timeline: updatedTimeline,
        };
      })
    );
  }, []);

  const updateReportClassification = useCallback(
    (reportId, { categoryId, institutionId, note }) => {
      const cat = categories.find((c) => c.id === categoryId);
      const inst = institutions.find((i) => i.id === institutionId);
      const timeStr = new Date().toISOString().slice(0, 16).replace('T', ' ');

      setReports((prev) =>
        prev.map((r) => {
          if (r.id !== reportId) return r;
          return {
            ...r,
            primaryCategoryId: cat?.id || r.primaryCategoryId,
            primaryCategory: cat?.name || r.primaryCategory,
            recommendedInstitutionId: inst?.id || r.recommendedInstitutionId,
            recommendedInstitution: inst?.name || r.recommendedInstitution,
            needsHumanReview: false,
            status: 'Referral Recommended',
            referralMethod: 'Citizen-Submitted Official Channel (Reviewer Verified)',
            timeline: [
              ...r.timeline,
              {
                id: `t-${Date.now()}`,
                type: 'platform',
                title: 'Classification Reviewed by Authorised Admin',
                date: timeStr,
                note:
                  note ||
                  `Confirmed category "${cat?.name || r.primaryCategory}" and institution "${inst?.name || r.recommendedInstitution}".`,
              },
            ],
          };
        })
      );
      showToast(`Classification updated for ${reportId}.`);
    },
    [categories, institutions, showToast]
  );

  const updateReportStatus = useCallback(
    (reportId, newStatus) => {
      // Prevent fabricating official institutional acknowledgements
      const allowedPlatformStatuses = [
        'Submitted to Platform',
        'Under Classification Review',
        'Referral Recommended',
        'Awaiting Citizen Submission',
        'Update Available',
      ];
      if (!allowedPlatformStatuses.includes(newStatus)) {
        showToast(
          'Official institutional acknowledgements cannot be manually fabricated.',
          'warning'
        );
        return;
      }
      const timeStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
      setReports((prev) =>
        prev.map((r) => {
          if (r.id !== reportId) return r;
          return {
            ...r,
            status: newStatus,
            timeline: [
              ...r.timeline,
              {
                id: `t-${Date.now()}`,
                type: 'platform',
                title: `Platform Status Updated: ${newStatus}`,
                date: timeStr,
                note: 'Updated by platform administrator (demonstration record).',
              },
            ],
          };
        })
      );
      showToast(`Status updated for ${reportId}.`);
    },
    [showToast]
  );

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read.');
  }, [showToast]);

  const upsertCategory = useCallback(
    (category) => {
      if (category.id) {
        setCategories((prev) =>
          prev.map((c) => (c.id === category.id ? { ...c, ...category } : c))
        );
        showToast(`Category "${category.name}" updated.`);
      } else {
        const created = {
          ...category,
          id: `cat-${Date.now()}`,
          slug: category.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          active: true,
        };
        setCategories((prev) => [...prev, created]);
        showToast(`Category "${category.name}" added.`);
      }
    },
    [showToast]
  );

  const toggleCategoryActive = useCallback((id) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
  }, []);

  const upsertInstitution = useCallback(
    (institution) => {
      if (institution.id) {
        setInstitutions((prev) =>
          prev.map((i) =>
            i.id === institution.id ? { ...i, ...institution } : i
          )
        );
        showToast(`Institution "${institution.name}" updated.`);
      } else {
        const created = {
          ...institution,
          id: `inst-${Date.now()}`,
          active: true,
          websiteVerified: false,
          reportingChannels: institution.reportingChannels?.length
            ? institution.reportingChannels
            : ['Official channel pending verification'],
          instructions: institution.instructions?.length
            ? institution.instructions
            : ['Follow the receiving institution’s official guidance.'],
        };
        setInstitutions((prev) => [...prev, created]);
        showToast(`Institution "${institution.name}" added.`);
      }
    },
    [showToast]
  );

  const toggleInstitutionActive = useCallback((id) => {
    setInstitutions((prev) =>
      prev.map((i) => (i.id === id ? { ...i, active: !i.active } : i))
    );
  }, []);

  const toggleUserStatus = useCallback((userId) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' }
          : u
      )
    );
  }, []);

  const upsertOrgAccount = useCallback(
    (account) => {
      const inst = institutions.find((i) => i.id === account.institutionId);
      const normalizedEmail = (account.email || '').trim().toLowerCase();

      if (account.id) {
        setOrgAccounts((prev) =>
          prev.map((a) =>
            a.id === account.id
              ? {
                  ...a,
                  ...account,
                  email: normalizedEmail,
                  institutionName: inst?.name || a.institutionName,
                  portalTitle:
                    account.portalTitle?.trim() ||
                    `${inst?.shortName || 'Partner'} - Organisation Portal`,
                }
              : a
          )
        );
        showToast(`Organisation account "${account.fullName}" updated.`);
      } else {
        const created = {
          id: `org-acc-${Date.now()}`,
          fullName: account.fullName.trim(),
          email: normalizedEmail,
          phone: account.phone?.trim() || '',
          institutionId: account.institutionId,
          institutionName: inst?.name || 'Partner Institution',
          portalTitle:
            account.portalTitle?.trim() ||
            `${inst?.shortName || 'Partner'} - Organisation Portal`,
          orgRole: account.orgRole || 'Organisation Admin',
          passwordHint: account.passwordHint || 'demo1234',
          status: 'Active',
          createdDate: new Date().toISOString().slice(0, 10),
        };
        setOrgAccounts((prev) => [created, ...prev]);
        showToast(
          `Organisation account created for ${created.institutionName} (${created.email}).`
        );
      }
    },
    [institutions, showToast]
  );

  const toggleOrgAccountStatus = useCallback((id) => {
    setOrgAccounts((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status: a.status === 'Active' ? 'Inactive' : 'Active' }
          : a
      )
    );
  }, []);

  const deleteOrgAccount = useCallback(
    (id) => {
      setOrgAccounts((prev) => prev.filter((a) => a.id !== id));
      showToast('Organisation account removed from demo list.');
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    setReports(INITIAL_REPORTS);
    setInstitutions(INITIAL_INSTITUTIONS);
    setCategories(INITIAL_CATEGORIES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setUsers(INITIAL_USERS);
    setOrgAccounts(INITIAL_ORG_ACCOUNTS);
    showToast('Demonstration data reset to defaults.');
  }, [showToast]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        reports,
        institutions,
        categories,
        notifications,
        users,
        orgAccounts,
        unreadCount,
        toast,
        showToast,
        clearToast,
        createReport,
        confirmReferralGuidance,
        updateReportClassification,
        updateReportStatus,
        markNotificationRead,
        markAllNotificationsRead,
        upsertCategory,
        toggleCategoryActive,
        upsertInstitution,
        toggleInstitutionActive,
        toggleUserStatus,
        upsertOrgAccount,
        toggleOrgAccountStatus,
        deleteOrgAccount,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
