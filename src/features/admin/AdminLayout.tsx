import React, { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { LayoutDashboard, Shield, Briefcase, Building2, Tag, Star, BarChart2, Menu, X } from 'lucide-react';
import './AdminLayout.css';

const NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, end: true },
  { to: '/admin/verification', label: 'Certificate Queue', icon: <Shield size={20} />, badge: 7 },
  { to: '/admin/jobs', label: 'Job Moderation', icon: <Briefcase size={20} /> },
  { to: '/admin/employers', label: 'Employers', icon: <Building2 size={20} /> },
  { to: '/admin/categories', label: 'Categories', icon: <Tag size={20} /> },
  { to: '/admin/featured', label: 'Featured Listings', icon: <Star size={20} /> },
  { to: '/admin/analytics', label: 'Analytics', icon: <BarChart2 size={20} /> },
];

export const AdminLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="admin-layout">
      {sidebarOpen && <div className="admin-overlay" onClick={() => setSidebarOpen(false)} aria-hidden="true" />}

      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Admin navigation">
        <div className="admin-sidebar-header">
          <div className="admin-brand">
            <span className="admin-brand-icon" aria-hidden="true">⚡</span>
            <div>
              <span className="admin-brand-name">EnableWork</span>
              <span className="admin-brand-sub">Admin Panel</span>
            </div>
          </div>
          <button className="admin-sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Close menu"><X size={20} /></button>
        </div>

        <nav className="admin-nav" aria-label="Admin sections">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <span className="admin-nav-icon" aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
              {item.badge && (
                <span className="admin-nav-badge" aria-label={`${item.badge} pending`}>{item.badge}</span>
              )}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="admin-main">
        <div className="admin-topbar">
          <button className="admin-menu-btn" onClick={() => setSidebarOpen(true)} aria-label="Open menu"><Menu size={22} /></button>
          <span className="admin-topbar-title">Admin Panel</span>
        </div>
        <main id="main-content" className="admin-content"><Outlet /></main>
      </div>
    </div>
  );
};
