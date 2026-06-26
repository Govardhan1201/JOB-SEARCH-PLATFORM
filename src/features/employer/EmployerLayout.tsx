import React, { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, Briefcase, Users, Building2, Settings, Menu, X } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import './EmployerLayout.css';

const NAV_ITEMS = [
  { to: '/employer/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, end: true },
  { to: '/employer/jobs/new', label: 'Post a Job', icon: <PlusCircle size={20} /> },
  { to: '/employer/jobs', label: 'My Jobs', icon: <Briefcase size={20} /> },
  { to: '/employer/applicants', label: 'Applicants', icon: <Users size={20} /> },
  { to: '/employer/company', label: 'Company Profile', icon: <Building2 size={20} /> },
  { to: '/settings', label: 'Settings', icon: <Settings size={20} /> },
];

export const EmployerLayout: React.FC = () => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="employer-layout">
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} aria-hidden="true" />}

      <aside className={`employer-sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Employer navigation">
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo">
            <span aria-hidden="true">⚡</span><span>EnableWork</span>
          </Link>
          <button className="sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Close navigation"><X size={20} /></button>
        </div>

        <div className="sidebar-company">
          <div className="company-avatar" aria-hidden="true">{user?.full_name?.[0] || 'E'}</div>
          <div>
            <span className="company-name">{user?.full_name || 'Your Company'}</span>
            <span className="company-role">Employer Account</span>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Employer dashboard">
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

      <div className="employer-main">
        <div className="employer-topbar">
          <button className="topbar-menu-btn" onClick={() => setSidebarOpen(true)} aria-label="Open navigation" aria-expanded={sidebarOpen}>
            <Menu size={22} />
          </button>
          <Link to="/" className="topbar-logo"><span aria-hidden="true">⚡</span><span>EnableWork</span></Link>
          <Link to="/employer/jobs/new" className="topbar-post-btn">+ Post Job</Link>
        </div>
        <main id="main-content" className="employer-content"><Outlet /></main>
      </div>
    </div>
  );
};
