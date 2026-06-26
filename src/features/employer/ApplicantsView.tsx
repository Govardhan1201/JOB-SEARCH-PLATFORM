import React, { useState } from 'react';
import { BadgeCheck, MapPin, Briefcase, FileText, CheckCircle, XCircle, ChevronRight } from 'lucide-react';
import './ApplicantsView.css';

const TABS = ['All', 'Under Review', 'Shortlisted', 'Interview', 'Selected', 'Rejected'];

const DEMO_APPLICANTS = [
  { id: '1', name: 'Ravi Kumar', role: 'Senior Frontend Developer', status: 'Under Review', verified: true, exp: '5 Years', location: 'Bengaluru', skills: ['React', 'TypeScript', 'Accessibility'] },
  { id: '2', name: 'Priya Sharma', role: 'Senior Frontend Developer', status: 'Shortlisted', verified: true, exp: '4 Years', location: 'Remote', skills: ['Vue', 'React', 'CSS'] },
  { id: '3', name: 'Amit Singh', role: 'UX Designer', status: 'Interview', verified: false, exp: '3 Years', location: 'Delhi', skills: ['Figma', 'User Research'] },
];

export const ApplicantsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');

  const filtered = activeTab === 'All' ? DEMO_APPLICANTS : DEMO_APPLICANTS.filter(a => a.status === activeTab);

  return (
    <div className="applicants-view fade-in">
      <header className="dashboard-header">
        <h1>Applicant Tracking</h1>
        <p>Review applications and manage your hiring pipeline.</p>
      </header>

      <div className="dashboard-tabs" style={{ display: 'flex', gap: 'var(--space-2)', overflowX: 'auto', paddingBottom: 'var(--space-2)' }}>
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

      <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
        {filtered.map(app => (
          <div key={app.id} className="applicant-card">
            <div className="applicant-info">
              <h3>
                {app.name} 
                {app.verified && <span className="verified-badge" title="Disability Certificate Verified"><BadgeCheck size={14}/> Verified</span>}
              </h3>
              <div className="applicant-meta">
                <span><Briefcase size={14} /> Applied for {app.role}</span>
                <span><MapPin size={14} /> {app.location}</span>
                <span><FileText size={14} /> {app.exp} Exp</span>
              </div>
              <div className="skill-pill-container" style={{ display: 'flex', gap: 'var(--space-2)' }}>
                {app.skills.map(s => <span key={s} className="filter-chip" style={{ background: 'var(--color-bg-secondary)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>{s}</span>)}
              </div>
            </div>
            <div className="applicant-actions">
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                View Profile <ChevronRight size={16} />
              </button>
              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <button className="btn" style={{ flex: 1, justifyContent: 'center', background: 'var(--color-success-surface)', color: 'var(--color-success)' }} title="Shortlist">
                  <CheckCircle size={16} />
                </button>
                <button className="btn" style={{ flex: 1, justifyContent: 'center', background: 'var(--color-danger-surface)', color: 'var(--color-danger)' }} title="Reject">
                  <XCircle size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="empty-state">
            <Users size={48} className="empty-state__icon" style={{ color: 'var(--color-neutral-300)' }} />
            <h2>No applicants found</h2>
            <p>No candidates match the selected status.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Add missing Users import
import { Users } from 'lucide-react';
