import React, { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import {
  LayoutDashboard, User, Search, Bookmark, FileText,
  Shield, Bell, Settings, Menu, X, BadgeCheck, ChevronRight
} from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';
import './SeekerLayout.css';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: <LayoutDashboard size={20} />, end: true },
  { to: '/dashboard/profile', label: 'My Profile', icon: <User size={20} /> },
  { to: '/jobs', label: 'Find Jobs', icon: <Search size={20} /> },
  { to: '/dashboard/saved', label: 'Saved Jobs', icon: <Bookmark size={20} /> },
  { to: '/dashboard/applications', label: 'Applications', icon: <FileText size={20} /> },
  { to: '/dashboard/resume', label: 'Resume Builder', icon: <FileText size={20} /> },
  { to: '/dashboard/verification', label: 'Verification', icon: <Shield size={20} /> },
  { to: '/notifications', label: 'Notifications', icon: <Bell size={20} /> },
  { to: '/settings', label: 'Settings', icon: <Settings size={20} /> },
];

export const SeekerLayout: React.FC = () => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const profileComplete = 68;

  return (
    <div className="seeker-layout">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside className={`seeker-sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Dashboard navigation">
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo" aria-label="EnableWork home">
            <span aria-hidden="true">⚡</span>
            <span>EnableWork</span>
          </Link>
          <button
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        {/* User info */}
        <div className="sidebar-user">
          <div className="sidebar-avatar" aria-hidden="true">
            {user?.full_name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">{user?.full_name}</span>
            <span className="sidebar-user-role">Job Seeker</span>
          </div>
          <BadgeCheck size={18} className="sidebar-verified-icon" aria-label="Profile not yet verified" />
        </div>

        {/* Profile completion */}
        <div className="sidebar-completion">
          <div className="completion-header">
            <span>Profile Complete</span>
            <span className="completion-pct">{profileComplete}%</span>
          </div>
          <div className="completion-bar" role="progressbar" aria-valuenow={profileComplete} aria-valuemin={0} aria-valuemax={100} aria-label={`Profile ${profileComplete}% complete`}>
            <div className="completion-fill" style={{ width: `${profileComplete}%` }} />
          </div>
          <Link to="/dashboard/profile" className="completion-link">
            Complete profile <ChevronRight size={14} aria-hidden="true" />
          </Link>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav" aria-label="Seeker dashboard">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <span className="nav-item-icon" aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <div className="seeker-main">
        {/* Top bar (mobile) */}
        <div className="seeker-topbar">
          <button
            className="topbar-menu-btn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={sidebarOpen}
          >
            <Menu size={22} />
          </button>
          <Link to="/" className="topbar-logo" aria-label="EnableWork">
            <span aria-hidden="true">⚡</span>
            <span>EnableWork</span>
          </Link>
          <Link to="/notifications" className="topbar-icon" aria-label="Notifications">
            <Bell size={20} />
          </Link>
        </div>

        {/* Page content */}
        <main id="main-content" className="seeker-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
