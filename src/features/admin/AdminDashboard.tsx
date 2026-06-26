import React from 'react';
import { Shield, Users, Briefcase, Building2, AlertTriangle, CheckCircle, ArrowRight, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import './AdminDashboard.css';

const STATS = [
  { label: 'Total Seekers', value: '4,521', icon: <Users size={22} />, color: 'blue' },
  { label: 'Pending Verifications', value: '7', icon: <Shield size={22} />, color: 'warning' },
  { label: 'Active Jobs', value: '382', icon: <Briefcase size={22} />, color: 'success' },
  { label: 'Employers', value: '145', icon: <Building2 size={22} />, color: 'purple' },
];

const RECENT_VERIFICATIONS = [
  { id: '1', name: 'Ravi Kumar', doc: 'State Disability Certificate', date: '2 hours ago', status: 'pending' },
  { id: '2', name: 'Sneha Patel', doc: 'UDID Card', date: '5 hours ago', status: 'pending' },
  { id: '3', name: 'Amit Singh', doc: 'Medical Board Cert.', date: '1 day ago', status: 'pending' },
];

const RECENT_ACTIVITY = [
  { id: '1', type: 'verified', message: 'Verified profile for Priya Sharma', time: '10 mins ago', icon: <CheckCircle size={16} /> },
  { id: '2', type: 'employer', message: 'New employer registered: TCS', time: '1 hour ago', icon: <Building2 size={16} /> },
  { id: '3', type: 'report', message: 'Job flagged for inaccessible requirements', time: '3 hours ago', icon: <AlertTriangle size={16} /> },
  { id: '4', type: 'job', message: '50 new jobs posted today', time: '5 hours ago', icon: <Briefcase size={16} /> },
];

export const AdminDashboard: React.FC = () => {
  return (
    <div className="admin-dashboard animate-fade-in">
      <div className="admin-page-header">
        <h1>Platform Overview</h1>
        <p>EnableWork system health and pending tasks.</p>
      </div>

      <div className="admin-stats-grid">
        {STATS.map(s => (
          <div key={s.label} className={`admin-stat-card stat-${s.color}`}>
            <div className="admin-stat-icon">{s.icon}</div>
            <div className="admin-stat-value">{s.value}</div>
            <div className="admin-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="admin-dashboard-grid">
        <section className="admin-panel">
          <div className="admin-panel-header">
            <div className="admin-panel-title">
              <Shield size={18} className="text-warning" />
              <h2>Verification Queue</h2>
              <span className="badge-warning">7 Pending</span>
            </div>
            <Link to="/admin/verification" className="admin-link">Review All <ArrowRight size={14} /></Link>
          </div>
          
          <div className="admin-list">
            {RECENT_VERIFICATIONS.map(v => (
              <div key={v.id} className="admin-list-item">
                <div className="admin-list-info">
                  <strong>{v.name}</strong>
                  <span>{v.doc}</span>
                </div>
                <div className="admin-list-meta">
                  <span>{v.date}</span>
                  <button type="button" className="admin-btn-sm">Review</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-panel">
          <div className="admin-panel-header">
            <div className="admin-panel-title">
              <Activity size={18} className="text-primary" />
              <h2>Recent Activity</h2>
            </div>
          </div>
          
          <div className="admin-activity-feed">
            {RECENT_ACTIVITY.map(act => (
              <div key={act.id} className="activity-item">
                <div className={`activity-icon icon-${act.type}`}>{act.icon}</div>
                <div className="activity-content">
                  <p>{act.message}</p>
                  <span>{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
