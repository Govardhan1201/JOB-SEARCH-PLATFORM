import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, Plus, MoreHorizontal } from 'lucide-react';
import './EmployerDashboard.css';

const DEMO_JOBS = [
  { id: '1', title: 'Senior Frontend Developer', status: 'Active', applicants: 24, posted_on: 'Oct 24, 2023', views: 342 },
  { id: '2', title: 'UX Designer', status: 'Active', applicants: 12, posted_on: 'Oct 20, 2023', views: 189 },
  { id: '3', title: 'Customer Support Lead', status: 'Closed', applicants: 89, posted_on: 'Sep 15, 2023', views: 1205 },
];

export const EmployerJobsPage: React.FC = () => {
  return (
    <div className="employer-dashboard fade-in">
      <header className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="dashboard-title">Manage Jobs</h1>
          <p className="dashboard-subtitle">View and manage your active and past job postings.</p>
        </div>
        <Link to="/employer/jobs/new" className="btn btn-primary">
          <Plus size={18} /> Post New Job
        </Link>
      </header>

      <div className="dashboard-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="recent-apps-table">
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Status</th>
              <th>Posted Date</th>
              <th>Views</th>
              <th>Applicants</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {DEMO_JOBS.map(job => (
              <tr key={job.id}>
                <td style={{ fontWeight: 600 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <Briefcase size={16} className="text-muted" />
                    <Link to={`/jobs/${job.id}`} style={{ color: 'var(--color-text-primary)' }}>{job.title}</Link>
                  </div>
                </td>
                <td>
                  <span className={`status-badge ${job.status === 'Active' ? 'success' : ''}`} 
                        style={job.status === 'Closed' ? { background: 'var(--color-neutral-200)', color: 'var(--color-text-secondary)' } : { background: 'var(--color-success-surface)', color: 'var(--color-success)' }}>
                    {job.status}
                  </span>
                </td>
                <td>{job.posted_on}</td>
                <td>{job.views}</td>
                <td>
                  <Link to="/employer/applicants" style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>
                    <Users size={14} /> {job.applicants}
                  </Link>
                </td>
                <td>
                  <button className="btn" style={{ padding: 'var(--space-1) var(--space-2)', background: 'none', color: 'var(--color-text-muted)' }}>
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
