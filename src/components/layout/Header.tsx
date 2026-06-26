import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Menu, X, Bell, Search, ChevronDown, User, LogOut, Settings, Briefcase, LayoutDashboard
} from 'lucide-react';
import { useAuth } from '../../features/auth/AuthContext';
import './Header.css';

export const Header: React.FC = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const dashboardLink = user?.role === 'employer'
    ? '/employer/dashboard'
    : user?.role === 'admin'
    ? '/admin/dashboard'
    : '/dashboard';

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`} role="banner">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <div className="container">
        <div className="header-inner">
          {/* Logo */}
          <Link to="/" className="header-logo" aria-label="EnableWork — Home">
            <span className="header-logo-icon" aria-hidden="true">⚡</span>
            <span className="header-logo-text">EnableWork</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="header-nav" aria-label="Main navigation">
            <NavLink to="/jobs" className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}>
              Find Jobs
            </NavLink>
            <NavLink to="/employers" className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}>
              For Employers
            </NavLink>
            <NavLink to="/how-it-works" className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}>
              How It Works
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}>
              About
            </NavLink>
          </nav>

          {/* Actions */}
          <div className="header-actions">
            {user ? (
              <>
                <Link to="/jobs" className="header-icon-btn" aria-label="Search jobs">
                  <Search size={20} />
                </Link>
                <Link to="/notifications" className="header-icon-btn" aria-label="Notifications">
                  <Bell size={20} />
                  <span className="notif-dot" aria-label="New notifications" />
                </Link>

                {/* Profile Dropdown */}
                <div className="profile-dropdown-wrapper">
                  <button
                    className="profile-trigger"
                    onClick={() => setProfileOpen(!profileOpen)}
                    aria-expanded={profileOpen}
                    aria-haspopup="true"
                    aria-label="Profile menu"
                  >
                    <div className="profile-avatar">
                      {user.avatar_url ? (
                        <img src={user.avatar_url} alt="" />
                      ) : (
                        <span aria-hidden="true">{user.full_name?.[0]?.toUpperCase() || 'U'}</span>
                      )}
                    </div>
                    <span className="profile-name">{user.full_name?.split(' ')[0]}</span>
                    <ChevronDown size={16} aria-hidden="true" />
                  </button>

                  {profileOpen && (
                    <div className="profile-dropdown" role="menu">
                      <div className="dropdown-header">
                        <span className="dropdown-name">{user.full_name}</span>
                        <span className="dropdown-role">{user.email}</span>
                      </div>
                      <hr className="dropdown-divider" />
                      <Link to={dashboardLink} className="dropdown-item" role="menuitem" onClick={() => setProfileOpen(false)}>
                        <LayoutDashboard size={16} /> Dashboard
                      </Link>
                      {user.role === 'seeker' && (
                        <Link to="/profile" className="dropdown-item" role="menuitem" onClick={() => setProfileOpen(false)}>
                          <User size={16} /> My Profile
                        </Link>
                      )}
                      {user.role === 'employer' && (
                        <Link to="/employer/jobs" className="dropdown-item" role="menuitem" onClick={() => setProfileOpen(false)}>
                          <Briefcase size={16} /> My Jobs
                        </Link>
                      )}
                      <Link to="/settings" className="dropdown-item" role="menuitem" onClick={() => setProfileOpen(false)}>
                        <Settings size={16} /> Settings
                      </Link>
                      <hr className="dropdown-divider" />
                      <button className="dropdown-item dropdown-item--danger" role="menuitem" onClick={handleSignOut}>
                        <LogOut size={16} /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-ghost-nav">Sign In</Link>
                <Link to="/register" className="btn-nav-primary">Get Started</Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          <nav>
            <Link to="/jobs" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Find Jobs</Link>
            <Link to="/employers" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>For Employers</Link>
            <Link to="/how-it-works" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>How It Works</Link>
            <Link to="/about" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>About</Link>
            {user ? (
              <>
                <Link to={dashboardLink} className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Dashboard</Link>
                <button className="mobile-nav-link mobile-nav-signout" onClick={handleSignOut}>Sign Out</button>
              </>
            ) : (
              <div className="mobile-auth-buttons">
                <Link to="/login" className="btn btn-secondary" onClick={() => setMobileOpen(false)}>Sign In</Link>
                <Link to="/register" className="btn btn-primary" onClick={() => setMobileOpen(false)}>Get Started</Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};
