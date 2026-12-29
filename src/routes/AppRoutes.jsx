import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import PublicLayout from '../layouts/PublicLayout.jsx';
import AuthLayout from '../layouts/AuthLayout.jsx';
import UserLayout from '../layouts/UserLayout.jsx';
import AdminLayout from '../layouts/AdminLayout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';

import LandingPage from '../pages/public/LandingPage.jsx';
import About from '../pages/public/About.jsx';
import FAQs from '../pages/public/FAQs.jsx';
import Contact from '../pages/public/Contact.jsx';

import Login from '../pages/auth/Login.jsx';
import Register from '../pages/auth/Register.jsx';
import ForgotPassword from '../pages/auth/ForgotPassword.jsx';

import Dashboard from '../pages/user/Dashboard.jsx';
import ReportProblem from '../pages/user/ReportProblem.jsx';
import Analysis from '../pages/user/Analysis.jsx';
import Recommendation from '../pages/user/Recommendation.jsx';
import ReferralConfirmation from '../pages/user/ReferralConfirmation.jsx';
import MyReports from '../pages/user/MyReports.jsx';
import TrackReferrals from '../pages/user/TrackReferrals.jsx';
import Notifications from '../pages/user/Notifications.jsx';
import Profile from '../pages/user/Profile.jsx';
import Settings from '../pages/user/Settings.jsx';

import AdminDashboard from '../pages/admin/AdminDashboard.jsx';
import Reports from '../pages/admin/Reports.jsx';
import ClassificationReview from '../pages/admin/ClassificationReview.jsx';
import Categories from '../pages/admin/Categories.jsx';
import Institutions from '../pages/admin/Institutions.jsx';
import Referrals from '../pages/admin/Referrals.jsx';
import Analytics from '../pages/admin/Analytics.jsx';
import Users from '../pages/admin/Users.jsx';
import AdminSettings from '../pages/admin/AdminSettings.jsx';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public Website */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Authentication */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>

        {/* Citizen Portal */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="citizen">
              <UserLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="report" element={<ReportProblem />} />
          <Route path="analysis/:id" element={<Analysis />} />
          <Route path="recommendation/:id" element={<Recommendation />} />
          <Route
            path="referral-confirmation/:id"
            element={<ReferralConfirmation />}
          />
          <Route path="my-reports" element={<MyReports />} />
          <Route path="track-referrals" element={<TrackReferrals />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Administrator Portal */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="reports" element={<Reports />} />
          <Route
            path="classification-review"
            element={<ClassificationReview />}
          />
          <Route path="categories" element={<Categories />} />
          <Route path="institutions" element={<Institutions />} />
          <Route path="referrals" element={<Referrals />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="users" element={<Users />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
