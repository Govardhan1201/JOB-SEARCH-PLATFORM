import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase, Users, CheckCircle, Calendar, ArrowRight,
  Eye, Edit, XCircle, BadgeCheck, PlusCircle, TrendingUp
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import './EmployerDashboard.css';

const STATS = [
  { label: 'Active Jobs', value: '6', icon: <Briefcase size={22} />, color: 'blue' },
  { label: 'Total Applicants', value: '147', icon: <Users size={22} />, color: 'green' },
  { label: 'Shortlisted', value: '23', icon: <CheckCircle size={22} />, color: 'purple' },
  { label: 'Interviews Scheduled', value: '8', icon: <Calendar size={22} />, color: 'orange' },
];

const RECENT_APPLICANTS = [
  { id: '1', name: 'Arjun Mehta', role: 'Senior Data Analyst', skills: 'Python, SQL, Excel', exp: '4 yrs', verified: true, date: '24 Jun', status: 'shortlisted' },
  { id: '2', name: 'Kavitha Rajan', role: 'Content Writer', skills: 'SEO, Writing, Research', exp: '2 yrs', verified: true, date: '23 Jun', status: 'under_review' },
  { id: '3', name: 'Pradeep Kumar', role: 'UI/UX Designer', skills: 'Figma, Prototyping', exp: '3 yrs', verified: false, date: '22 Jun', status: 'applied' },
  { id: '4', name: 'Nisha Fernandez', role: 'Junior Accountant', skills: 'Tally, Excel, Accounting', exp: '1 yr', verified: true, date: '21 Jun', status: 'interview' },
];

const MY_JOBS = [
  { id: '1', title: 'Senior Data Analyst', applicants: 42, posted: '10 Jun', deadline: '10 Jul', status: 'active', exclusive: false },
  { id: '2', title: 'Content Writer', applicants: 28, posted: '8 Jun', deadline: '8 Jul', status: 'active', exclusive: true },
  { id: '3', title: 'UI/UX Designer', applicants: 19, posted: '5 Jun', deadline: '5 Jul', status: 'active', exclusive: false },
  { id: '4', title: 'Customer Executive', applicants: 58, posted: '1 Jun', deadline: '30 Jun', status: 'closed', exclusive: false },
];

const STATUS_CONFIG: Record<string, { label: string; cls: string }> = {
  applied: { label: 'Applied', cls: 'badge-applied' },
  under_review: { label: 'Under Review', cls: 'badge-review' },
  shortlisted: { label: 'Shortlisted', cls: 'badge-shortlisted' },
  interview: { label: 'Interview', cls: 'badge-interview' },
  selected: { label: 'Selected', cls: 'badge-selected' },
  rejected: { label: 'Rejected', cls: 'badge-rejected' },
};

export const EmployerDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="employer-dashboard animate-fade-in">
      <div className="dashboard-welcome">
        <div>
          <h1>Employer Dashboard</h1>
          <p>Welcome back, {user?.full_name?.split(' ')[0]}. Manage your hiring pipeline.</p>
        </div>
        <Link to="/employer/jobs/new" className="btn-post-job">
          <PlusCircle size={18} aria-hidden="true" /> Post New Job
        </Link>
      </div>

      {/* Stats */}
      <div className="emp-stats-grid" role="list">
        {STATS.map(s => (
          <div key={s.label} className={`emp-stat-card emp-stat--${s.color}`} role="listitem">
            <div className="emp-stat-icon" aria-hidden="true">{s.icon}</div>
            <div className="emp-stat-value">{s.value}</div>
            <div className="emp-stat-label">{s.label}</div>
            <TrendingUp size={14} className="emp-stat-trend" aria-hidden="true" />
          </div>
        ))}
      </div>

      <div className="emp-grid">
        {/* Recent Applicants */}
        <section className="emp-card" aria-labelledby="applicants-heading">
          <div className="card-header">
            <h2 id="applicants-heading">Recent Applicants</h2>
            <Link to="/employer/applicants" className="card-link">View all <ArrowRight size={14} /></Link>
          </div>
          <div className="applicants-list">
            {RECENT_APPLICANTS.map(app => {
              const s = STATUS_CONFIG[app.status];
              return (
                <div key={app.id} className="applicant-row">
                  <div className="applicant-avatar" aria-hidden="true">{app.name[0]}</div>
                  <div className="applicant-info">
                    <div className="applicant-name-row">
                      <span className="applicant-name">{app.name}</span>
                      {app.verified && (
                        <BadgeCheck size={15} className="verified-icon" aria-label="Disability verified" />
                      )}
                    </div>
                    <span className="applicant-role">{app.role} · {app.exp} exp</span>
                    <span className="applicant-skills">{app.skills}</span>
                  </div>
                  <div className="applicant-actions">
                    <span className={`status-badge ${s.cls}`}>{s.label}</span>
                    <div className="action-btns">
                      <button type="button" className="icon-btn" aria-label={`View ${app.name}'s profile`}>
                        <Eye size={16} />
                      </button>
                      <button type="button" className="icon-btn icon-btn--green" aria-label={`Shortlist ${app.name}`}>
                        <CheckCircle size={16} />
                      </button>
                      <button type="button" className="icon-btn icon-btn--red" aria-label={`Reject ${app.name}`}>
                        <XCircle size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* My Jobs */}
        <section className="emp-card" aria-labelledby="myjobs-heading">
          <div className="card-header">
            <h2 id="myjobs-heading">My Active Jobs</h2>
            <Link to="/employer/jobs" className="card-link">All jobs <ArrowRight size={14} /></Link>
          </div>
          <div className="jobs-list">
            {MY_JOBS.map(job => (
              <div key={job.id} className={`job-row ${job.status === 'closed' ? 'job-row--closed' : ''}`}>
                <div className="job-row-info">
                  <div className="job-row-title-row">
                    <span className="job-row-title">{job.title}</span>
                    {job.exclusive && <span className="mini-badge-reserved">Reserved</span>}
                    <span className={`job-status-badge ${job.status === 'active' ? 'active-badge' : 'closed-badge'}`}>
                      {job.status === 'active' ? 'Active' : 'Closed'}
                    </span>
                  </div>
                  <div className="job-row-meta">
                    <span><Users size={12} /> {job.applicants} applicants</span>
                    <span>Posted: {job.posted}</span>
                    <span>Deadline: {job.deadline}</span>
                  </div>
                </div>
                <div className="job-row-actions">
                  <Link to={`/employer/applicants?job=${job.id}`} className="btn-sm-outline">
                    Applicants
                  </Link>
                  <button type="button" className="icon-btn" aria-label={`Edit ${job.title}`}><Edit size={15} /></button>
                </div>
              </div>
            ))}
          </div>
          <Link to="/employer/jobs/new" className="new-job-link">
            <PlusCircle size={16} /> Post another job
          </Link>
        </section>
      </div>
    </div>
  );
};
