import { Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  ClipboardCheck,
  Tags,
  Building2,
  UserPlus,
  GitBranch,
  BarChart3,
  Users,
  Settings,
} from 'lucide-react';
import DashboardLayout from '../components/dashboard/DashboardLayout.jsx';
import { useApp } from '../context/AppContext.jsx';

const ADMIN_TITLE_MAP = {
  '/admin/dashboard': 'Dashboard',
  '/admin/reports': 'All Reports',
  '/admin/classification-review': 'Classification Review',
  '/admin/categories': 'Complaint Categories',
  '/admin/institutions': 'Institution Management',
  '/admin/organisations': 'Organisation Accounts',
  '/admin/referrals': 'Referral Management',
  '/admin/analytics': 'Analytics',
  '/admin/users': 'User Management',
  '/admin/settings': 'Settings',
};

export default function AdminLayout() {
  const { reports } = useApp();
  const { pathname } = useLocation();
  const reviewCount = reports.filter(
    (r) => r.status === 'Under Classification Review' || r.needsHumanReview
  ).length;

  const menuItems = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/admin/reports', label: 'All Reports', icon: FileText },
    {
      to: '/admin/classification-review',
      label: 'Classification Review',
      icon: ClipboardCheck,
      badge: reviewCount,
    },
    { to: '/admin/categories', label: 'Complaint Categories', icon: Tags },
    { to: '/admin/institutions', label: 'Institution Management', icon: Building2 },
    { to: '/admin/organisations', label: 'Organisation Accounts', icon: UserPlus },
    { to: '/admin/referrals', label: 'Referral Management', icon: GitBranch },
    { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
    { to: '/admin/users', label: 'User Management', icon: Users },
    { to: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <DashboardLayout
      brandSubtitle="Administrator Portal"
      menuItems={menuItems}
      pageTitle={ADMIN_TITLE_MAP[pathname] || 'Dashboard'}
      notificationsPath="/admin/classification-review"
      profilePath="/admin/settings"
      settingsPath="/admin/settings"
      searchPlaceholder="Search all reports..."
    >
      <Outlet />
    </DashboardLayout>
  );
}
