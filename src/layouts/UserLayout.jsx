import { Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FilePlus2,
  FolderOpen,
  Route,
  Bell,
  User,
  Settings,
} from 'lucide-react';
import DashboardLayout from '../components/dashboard/DashboardLayout.jsx';
import { useApp } from '../context/AppContext.jsx';

const TITLE_MAP = {
  '/dashboard': 'Overview',
  '/dashboard/report': 'Report a Problem',
  '/dashboard/my-reports': 'My Reports',
  '/dashboard/track-referrals': 'Track Referrals',
  '/dashboard/notifications': 'Notifications',
  '/dashboard/profile': 'My Profile',
  '/dashboard/settings': 'Settings',
};

export default function UserLayout() {
  const { unreadCount } = useApp();
  const { pathname } = useLocation();

  const pageTitle =
    TITLE_MAP[pathname] ||
    (pathname.startsWith('/dashboard/analysis/')
      ? 'AI Analysis'
      : pathname.startsWith('/dashboard/recommendation/')
      ? 'Institution Recommendation'
      : pathname.startsWith('/dashboard/referral-confirmation/')
      ? 'Referral Guidance'
      : 'Overview');

  const menuItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/dashboard/report', label: 'Report a Problem', icon: FilePlus2 },
    { to: '/dashboard/my-reports', label: 'My Reports', icon: FolderOpen },
    { to: '/dashboard/track-referrals', label: 'Track Referrals', icon: Route },
    {
      to: '/dashboard/notifications',
      label: 'Notifications',
      icon: Bell,
      badge: unreadCount,
    },
    { to: '/dashboard/profile', label: 'My Profile', icon: User },
    { to: '/dashboard/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <DashboardLayout
      brandSubtitle="Citizen Portal"
      menuItems={menuItems}
      pageTitle={pageTitle}
      notificationsPath="/dashboard/notifications"
      profilePath="/dashboard/profile"
      settingsPath="/dashboard/settings"
      searchPlaceholder="Search my reports..."
    >
      <Outlet />
    </DashboardLayout>
  );
}
