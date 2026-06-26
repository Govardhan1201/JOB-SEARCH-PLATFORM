import React, { useState } from 'react';
import { Briefcase, AlertOctagon, CheckCircle, XCircle, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import './AdminDashboard.css';

const DEMO_JOBS = [
  { id: '1', title: 'Data Entry Specialist', company: 'Global Solutions', status: 'Flagged', reason: 'Possible scam / fee requested', reported_by: 3, date: 'Oct 26, 2023' },
  { id: '2', title: 'Content Writer', company: 'Media Corp', status: 'Pending Review', reason: 'Missing accessibility details', reported_by: 0, date: 'Oct 26, 2023' },
];

export const JobModeration: React.FC = () => {
  const [jobs, setJobs] = useState(DEMO_JOBS);

  const handleAction = (id: string, action: string) => {
    setJobs(prev => prev.filter(j => j.id !== id));
  };

  return (
    <div className="admin-dashboard fade-in">
      <header className="dashboard-header">
        <h1>Job Moderation</h1>
        <p>Review flagged jobs and ensure compliance with platform standards.</p>
      </header>

      <div className="dashboard-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="recent-apps-table">
          <thead>
            <tr>
              <th>Job & Company</th>
              <th>Status / Issue</th>
              <th>Reports</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map(job => (
              <tr key={job.id}>
                <td>
                  <div style={{ fontWeight: 600, marginBottom: '4px' }}>{job.title}</div>
                  <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>{job.company}</div>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <AlertOctagon size={16} className={job.status === 'Flagged' ? 'text-danger' : 'text-warning'} />
                    <span style={{ fontWeight: 500, color: job.status === 'Flagged' ? 'var(--color-danger)' : 'var(--color-warning)' }}>{job.reason}</span>
                  </div>
                </td>
                <td>{job.reported_by > 0 ? <strong className="text-danger">{job.reported_by}</strong> : '-'}</td>
                <td>{job.date}</td>
                <td>
                  <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    <Link to={`/jobs/${job.id}`} className="btn" style={{ padding: 'var(--space-1) var(--space-2)', border: '1px solid var(--color-border)' }} title="View Job">
                      <ExternalLink size={16} />
                    </Link>
                    <button onClick={() => handleAction(job.id, 'Approve')} className="btn" style={{ padding: 'var(--space-1) var(--space-2)', background: 'var(--color-success-surface)', color: 'var(--color-success)' }} title="Approve">
                      <CheckCircle size={16} />
                    </button>
                    <button onClick={() => handleAction(job.id, 'Remove')} className="btn" style={{ padding: 'var(--space-1) var(--space-2)', background: 'var(--color-danger-surface)', color: 'var(--color-danger)' }} title="Remove Job">
                      <XCircle size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {jobs.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: 'var(--space-8)', color: 'var(--color-text-muted)' }}>
                  No jobs currently require moderation.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
