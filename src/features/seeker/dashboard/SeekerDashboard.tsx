import React from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck, Upload, FileText, Briefcase, Bookmark,
  ArrowRight, CheckCircle, Clock, XCircle, AlertCircle,
  TrendingUp, Eye, User
} from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';
import './SeekerDashboard.css';

const QUICK_STATS = [
  { label: 'Applications Sent', value: '12', icon: <Briefcase size={20} />, color: 'blue' },
  { label: 'Saved Jobs', value: '8', icon: <Bookmark size={20} />, color: 'green' },
  { label: 'Profile Views', value: '34', icon: <Eye size={20} />, color: 'purple' },
  { label: 'Avg. Match Score', value: '81%', icon: <TrendingUp size={20} />, color: 'orange' },
];

const RECENT_APPLICATIONS = [
  { id: '1', job: 'Senior Data Analyst', company: 'Infosys', date: '20 Jun 2026', status: 'shortlisted' },
  { id: '2', job: 'Content Writer', company: 'Times Group', date: '18 Jun 2026', status: 'under_review' },
  { id: '3', job: 'UI/UX Designer', company: 'Razorpay', date: '15 Jun 2026', status: 'applied' },
  { id: '4', job: 'Junior Accountant', company: 'Deloitte India', date: '10 Jun 2026', status: 'rejected' },
];

const RECOMMENDED_JOBS = [
  { id: '1', title: 'Data Analyst', company: 'Wipro', location: 'Bengaluru / Remote', match: 92, salary: '₹12L–18L', tag: 'Screen Reader OK' },
  { id: '2', title: 'Technical Writer', company: 'Microsoft India', location: 'Hyderabad / Remote', match: 88, salary: '₹10L–14L', tag: 'Remote' },
  { id: '3', title: 'Business Analyst', company: 'HDFC Bank', location: 'Mumbai', match: 84, salary: '₹8L–12L', tag: 'Flexible Hours' },
];

const PROFILE_CHECKLIST = [
  { label: 'Basic info added', done: true },
  { label: 'Disability category set', done: true },
  { label: 'Skills added', done: true },
  { label: 'Accessibility preferences set', done: false },
  { label: 'Resume uploaded', done: false },
  { label: 'Certificate submitted', done: false },
];

const STATUS_CONFIG: Record<string, { label: string; icon: React.ReactNode; cls: string }> = {
  applied:      { label: 'Applied', icon: <Clock size={14} />, cls: 'status-applied' },
  under_review: { label: 'Under Review', icon: <AlertCircle size={14} />, cls: 'status-review' },
  shortlisted:  { label: 'Shortlisted', icon: <CheckCircle size={14} />, cls: 'status-shortlisted' },
  interview:    { label: 'Interview', icon: <CheckCircle size={14} />, cls: 'status-interview' },
  selected:     { label: 'Selected', icon: <CheckCircle size={14} />, cls: 'status-selected' },
  rejected:     { label: 'Not Selected', icon: <XCircle size={14} />, cls: 'status-rejected' },
};

export const SeekerDashboard: React.FC = () => {
  const { user } = useAuth();
  const completedItems = PROFILE_CHECKLIST.filter(i => i.done).length;
  const profilePct = Math.round((completedItems / PROFILE_CHECKLIST.length) * 100);

  return (
    <div className="seeker-dashboard animate-fade-in">
      {/* Welcome */}
      <div className="dashboard-welcome">
        <div>
          <h1>Welcome back, {user?.full_name?.split(' ')[0] || 'there'} 👋</h1>
          <p>Here's your hiring activity overview. Keep your profile updated for better matches.</p>
        </div>
        <Link to="/jobs" className="btn-primary-sm">
          <Briefcase size={16} aria-hidden="true" /> Browse Jobs
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="stats-row" role="list" aria-label="Your statistics">
        {QUICK_STATS.map(stat => (
          <div key={stat.label} className={`stat-card stat-card--${stat.color}`} role="listitem">
            <div className="stat-card-icon" aria-hidden="true">{stat.icon}</div>
            <div className="stat-card-value">{stat.value}</div>
            <div className="stat-card-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        {/* Left Column */}
        <div className="dashboard-left">
          {/* Profile Completion */}
          <section className="dashboard-card" aria-labelledby="completion-heading">
            <div className="card-header">
              <h2 id="completion-heading">Profile Completion</h2>
              <span className="completion-badge">{profilePct}% done</span>
            </div>
            <div className="completion-progress">
              <div className="progress-bar" role="progressbar" aria-valuenow={profilePct} aria-valuemin={0} aria-valuemax={100}>
                <div className="progress-fill" style={{ width: `${profilePct}%` }} />
              </div>
            </div>
            <ul className="checklist-items" aria-label="Profile completion checklist">
              {PROFILE_CHECKLIST.map(item => (
                <li key={item.label} className={`checklist-item ${item.done ? 'done' : ''}`}>
                  {item.done
                    ? <CheckCircle size={16} className="check-done" aria-hidden="true" />
                    : <div className="check-empty" aria-hidden="true" />
                  }
                  <span>{item.label}</span>
                  {!item.done && (
                    <Link to="/dashboard/profile" className="check-action" aria-label={`Complete: ${item.label}`}>
                      Add <ArrowRight size={12} />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {/* Verification Status */}
          <section className="dashboard-card verification-card" aria-labelledby="verif-heading">
            <div className="card-header">
              <h2 id="verif-heading">Disability Verification</h2>
            </div>
            <div className="verif-status-banner verif-status--not_submitted">
              <AlertCircle size={20} aria-hidden="true" />
              <div>
                <strong>Certificate Not Submitted</strong>
                <p>Upload your government-issued disability certificate to get a Verified badge. Verified profiles receive 3x more employer views.</p>
              </div>
            </div>
            <Link to="/dashboard/verification" className="btn-outline-primary">
              <Upload size={16} aria-hidden="true" /> Upload Certificate
            </Link>
          </section>
        </div>

        {/* Right Column */}
        <div className="dashboard-right">
          {/* Recent Applications */}
          <section className="dashboard-card" aria-labelledby="apps-heading">
            <div className="card-header">
              <h2 id="apps-heading">Recent Applications</h2>
              <Link to="/dashboard/applications" className="card-link">View all <ArrowRight size={14} /></Link>
            </div>
            {RECENT_APPLICATIONS.length === 0 ? (
              <div className="empty-state">
                <Briefcase size={32} aria-hidden="true" />
                <p>No applications yet. <Link to="/jobs">Start browsing jobs</Link></p>
              </div>
            ) : (
              <div className="applications-table" role="table" aria-label="Recent job applications">
                <div className="table-header" role="row">
                  <span role="columnheader">Job</span>
                  <span role="columnheader">Company</span>
                  <span role="columnheader">Applied</span>
                  <span role="columnheader">Status</span>
                </div>
                {RECENT_APPLICATIONS.map(app => {
                  const s = STATUS_CONFIG[app.status];
                  return (
                    <div key={app.id} className="table-row" role="row">
                      <span className="app-job" role="cell">
                        <Link to={`/jobs/${app.id}`}>{app.job}</Link>
                      </span>
                      <span className="app-company" role="cell">{app.company}</span>
                      <span className="app-date" role="cell">{app.date}</span>
                      <span role="cell">
                        <span className={`status-badge ${s.cls}`} aria-label={`Status: ${s.label}`}>
                          {s.icon} {s.label}
                        </span>
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Recommended Jobs */}
          <section className="dashboard-card" aria-labelledby="reco-heading">
            <div className="card-header">
              <h2 id="reco-heading">Recommended for You</h2>
              <Link to="/jobs" className="card-link">All jobs <ArrowRight size={14} /></Link>
            </div>
            <div className="reco-jobs">
              {RECOMMENDED_JOBS.map(job => (
                <article key={job.id} className="reco-job-card" aria-label={`${job.title} at ${job.company}`}>
                  <div className="reco-job-logo" aria-hidden="true">{job.company[0]}</div>
                  <div className="reco-job-info">
                    <Link to={`/jobs/${job.id}`} className="reco-job-title">{job.title}</Link>
                    <span className="reco-job-company">{job.company} · {job.location}</span>
                    <div className="reco-job-meta">
                      <span className="reco-salary">{job.salary}</span>
                      <span className="reco-tag">{job.tag}</span>
                    </div>
                  </div>
                  <div className="reco-match" aria-label={`${job.match}% match`}>
                    <span className="match-pct">{job.match}%</span>
                    <span className="match-lbl">Match</span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Quick Actions */}
          <section className="dashboard-card quick-actions" aria-labelledby="actions-heading">
            <h2 id="actions-heading" className="sr-only">Quick Actions</h2>
            <Link to="/dashboard/profile" className="quick-action-btn">
              <User size={18} aria-hidden="true" /> Complete Profile
            </Link>
            <Link to="/dashboard/verification" className="quick-action-btn">
              <BadgeCheck size={18} aria-hidden="true" /> Upload Certificate
            </Link>
            <Link to="/dashboard/resume" className="quick-action-btn">
              <FileText size={18} aria-hidden="true" /> Build Resume
            </Link>
            <Link to="/jobs" className="quick-action-btn">
              <Briefcase size={18} aria-hidden="true" /> Browse Jobs
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
};
