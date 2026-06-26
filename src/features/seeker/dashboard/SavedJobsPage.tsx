import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, MapPin, Briefcase, Trash2, ExternalLink } from 'lucide-react';
import './SeekerDashboard.css';

const DEMO_SAVED = [
  { id: '1', title: 'Senior Data Analyst', company: 'Infosys Ltd.', location: 'Bengaluru', work_mode: 'remote', salary: '₹12L - ₹18L', saved_on: 'Oct 24, 2023', active: true },
  { id: '2', title: 'Content Writer', company: 'Times of India Group', location: 'Mumbai', work_mode: 'hybrid', salary: '₹5L - ₹8L', saved_on: 'Oct 20, 2023', active: false },
];

export const SavedJobsPage: React.FC = () => {
  const [jobs, setJobs] = useState(DEMO_SAVED);

  const removeJob = (id: string) => {
    setJobs(jobs.filter(j => j.id !== id));
  };

  return (
    <div className="dashboard-content fade-in">
      <header className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Saved Jobs</h1>
          <p className="dashboard-subtitle">Jobs you have bookmarked for later.</p>
        </div>
      </header>

      {jobs.length === 0 ? (
        <div className="empty-state">
          <Bookmark size={48} className="empty-state__icon" style={{ color: 'var(--color-neutral-300)' }} />
          <h2>No saved jobs yet</h2>
          <p>Browse the job board and bookmark roles that match your profile.</p>
          <Link to="/jobs" className="btn btn-primary">Browse Jobs</Link>
        </div>
      ) : (
        <div className="saved-jobs-grid" style={{ display: 'grid', gap: 'var(--space-4)' }}>
          {jobs.map(job => (
            <div key={job.id} className="dashboard-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-5)' }}>
              <div className="job-info">
                <h3 style={{ fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-1)' }}>
                  {job.active ? (
                    <Link to={`/jobs/${job.id}`} style={{ color: 'var(--color-text-primary)', textDecoration: 'none' }}>{job.title}</Link>
                  ) : (
                    <span style={{ color: 'var(--color-text-muted)' }}>{job.title} (Closed)</span>
                  )}
                </h3>
                <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Briefcase size={14} /> {job.company}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={14} /> {job.location} ({job.work_mode})</span>
                  <span>Saved on {job.saved_on}</span>
                </div>
              </div>
              <div className="job-actions" style={{ display: 'flex', gap: 'var(--space-3)' }}>
                {job.active && (
                  <Link to={`/jobs/${job.id}`} className="btn btn-primary" style={{ padding: 'var(--space-2) var(--space-4)' }}>
                    Apply
                  </Link>
                )}
                <button 
                  onClick={() => removeJob(job.id)}
                  className="btn" 
                  style={{ background: 'var(--color-danger-surface)', color: 'var(--color-danger)' }}
                  title="Remove from saved"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
