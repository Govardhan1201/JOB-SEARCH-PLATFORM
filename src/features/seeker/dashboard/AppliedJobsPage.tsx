import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, MapPin, Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';
import './SeekerDashboard.css';

const TABS = ['All', 'Under Review', 'Shortlisted', 'Interview', 'Selected', 'Rejected'];

const DEMO_APPLICATIONS = [
  { id: '1', jobId: '101', title: 'Senior Data Analyst', company: 'Infosys Ltd.', status: 'Under Review', applied_on: 'Oct 25, 2023' },
  { id: '2', jobId: '102', title: 'Content Writer', company: 'Times of India Group', status: 'Shortlisted', applied_on: 'Oct 20, 2023' },
  { id: '3', jobId: '103', title: 'Customer Experience Associate', company: 'HDFC Bank', status: 'Interview', applied_on: 'Oct 15, 2023' },
  { id: '4', jobId: '104', title: 'Junior Accountant', company: 'Deloitte India', status: 'Rejected', applied_on: 'Sep 28, 2023' },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'Under Review': return <span className="status-badge" style={{ background: 'var(--color-warning-surface)', color: 'var(--color-warning)' }}><Clock size={14}/> {status}</span>;
    case 'Shortlisted': return <span className="status-badge" style={{ background: 'var(--color-info-surface)', color: 'var(--color-info)' }}><CheckCircle size={14}/> {status}</span>;
    case 'Interview': return <span className="status-badge" style={{ background: 'var(--color-primary-surface)', color: 'var(--color-primary)' }}><Calendar size={14}/> {status}</span>;
    case 'Selected': return <span className="status-badge" style={{ background: 'var(--color-success-surface)', color: 'var(--color-success)' }}><CheckCircle size={14}/> {status}</span>;
    case 'Rejected': return <span className="status-badge" style={{ background: 'var(--color-danger-surface)', color: 'var(--color-danger)' }}><XCircle size={14}/> {status}</span>;
    default: return <span className="status-badge">{status}</span>;
  }
};

export const AppliedJobsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');

  const filteredApps = activeTab === 'All' 
    ? DEMO_APPLICATIONS 
    : DEMO_APPLICATIONS.filter(app => app.status === activeTab);

  return (
    <div className="dashboard-content fade-in">
      <header className="dashboard-header">
        <div>
          <h1 className="dashboard-title">My Applications</h1>
          <p className="dashboard-subtitle">Track the status of jobs you've applied to.</p>
        </div>
      </header>

      <div className="dashboard-tabs" style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-6)', overflowX: 'auto', paddingBottom: 'var(--space-2)' }}>
        {TABS.map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`btn ${activeTab === tab ? 'btn-primary' : ''}`}
            style={activeTab !== tab ? { background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' } : {}}
          >
            {tab}
          </button>
        ))}
      </div>

      {filteredApps.length === 0 ? (
        <div className="empty-state">
          <Briefcase size={48} className="empty-state__icon" style={{ color: 'var(--color-neutral-300)' }} />
          <h2>No applications found</h2>
          <p>You haven't applied to any jobs in this status yet.</p>
          <Link to="/jobs" className="btn btn-primary">Browse Jobs</Link>
        </div>
      ) : (
        <div className="applications-grid" style={{ display: 'grid', gap: 'var(--space-4)' }}>
          {filteredApps.map(app => (
            <div key={app.id} className="dashboard-card" style={{ padding: 'var(--space-5)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-1)' }}>
                    <Link to={`/jobs/${app.jobId}`} style={{ color: 'var(--color-text-primary)', textDecoration: 'none' }}>{app.title}</Link>
                  </h3>
                  <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-4)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Briefcase size={14} /> {app.company}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={14} /> Applied on {app.applied_on}</span>
                  </div>
                </div>
                <div>
                  {getStatusBadge(app.status)}
                </div>
              </div>
              
              <div className="application-timeline" style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)' }}>
                {/* Visual timeline placeholder */}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Applied</span>
                  <span style={app.status !== 'Under Review' && app.status !== 'Rejected' ? { color: 'var(--color-primary)', fontWeight: 600 } : {}}>Reviewed</span>
                  <span style={app.status === 'Interview' || app.status === 'Selected' ? { color: 'var(--color-primary)', fontWeight: 600 } : {}}>Interview</span>
                  <span style={app.status === 'Selected' ? { color: 'var(--color-success)', fontWeight: 600 } : app.status === 'Rejected' ? { color: 'var(--color-danger)', fontWeight: 600 } : {}}>Final</span>
                </div>
                <div style={{ height: '4px', background: 'var(--color-neutral-200)', borderRadius: '2px', marginTop: 'var(--space-2)', position: 'relative' }}>
                  <div style={{ 
                    height: '100%', 
                    background: app.status === 'Rejected' ? 'var(--color-danger)' : app.status === 'Selected' ? 'var(--color-success)' : 'var(--color-primary)', 
                    borderRadius: '2px',
                    width: app.status === 'Rejected' ? '100%' : app.status === 'Under Review' ? '25%' : app.status === 'Shortlisted' ? '50%' : app.status === 'Interview' ? '75%' : '100%'
                  }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
