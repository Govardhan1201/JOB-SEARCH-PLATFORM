import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin, Briefcase, DollarSign, Clock, Building2, Share2,
  Bookmark, BookmarkCheck, ArrowLeft, Accessibility, CheckCircle,
  ExternalLink, FileText, ChevronRight
} from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { useAuth } from '../auth/AuthContext';
import './JobDetailPage.css';

// Demo data matching JobsPage
const JOB = {
  id: '1', title: 'Senior Data Analyst', company: 'Infosys Ltd.',
  location: 'Bengaluru, Karnataka', work_mode: 'remote',
  salary: '₹12,00,000 – ₹18,00,000 / yr', employment_type: 'Full-time',
  experience: '3–6 years', industry: 'Information Technology',
  posted_date: '2 days ago',
  disability_exclusive: false, accessibility_friendly: true,
  match_score: 92,
  description: `We are looking for a highly analytical Senior Data Analyst to join our central analytics team. You will be responsible for interpreting data, analyzing results, and providing ongoing reports. We highly encourage persons with disabilities to apply as this role is fully remote and our systems are heavily tested for accessibility.`,
  responsibilities: [
    'Interpret data, analyze results using statistical techniques',
    'Develop and implement databases, data collection systems, data analytics',
    'Acquire data from primary or secondary data sources',
    'Identify, analyze, and interpret trends or patterns in complex data sets'
  ],
  requirements: [
    'Proven working experience as a Data Analyst or Business Data Analyst',
    'Strong knowledge of and experience with reporting packages (Business Objects etc), databases (SQL etc)',
    'Knowledge of statistics and experience using statistical packages for analyzing datasets',
    'Strong analytical skills with the ability to collect, organize, analyze, and disseminate significant amounts of information'
  ],
  accommodations: [
    { label: 'Fully Remote Work', desc: 'Work from anywhere in India without office mandate.' },
    { label: 'Screen Reader Support', desc: 'Internal tools verified to work with JAWS and NVDA.' },
    { label: 'Flexible Hours', desc: 'Core overlap hours 11 AM - 3 PM, rest flexible.' }
  ],
  company_desc: `Infosys is a global leader in next-generation digital services and consulting. We enable clients in more than 50 countries to navigate their digital transformation.`,
};

export const JobDetailPage: React.FC = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'accessibility' | 'company'>('overview');
  const [saved, setSaved] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applied, setApplied] = useState(false);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setApplied(true);
    setShowApplyModal(false);
  };

  return (
    <div className="job-detail-page">
      <Header />
      <main className="jd-main">
        <div className="container">
          <Link to="/jobs" className="back-link">
            <ArrowLeft size={16} /> Back to jobs
          </Link>

          <div className="jd-grid">
            {/* Left Content */}
            <div className="jd-content">
              {/* Job Header */}
              <div className="jd-header-card">
                <div className="jd-header-top">
                  <div className="jd-company-logo">{JOB.company[0]}</div>
                  <div className="jd-header-info">
                    <h1>{JOB.title}</h1>
                    <div className="jd-company-name">
                      <Building2 size={16} /> {JOB.company}
                    </div>
                  </div>
                </div>

                <div className="jd-meta-grid">
                  <div className="jd-meta-item">
                    <MapPin size={18} className="text-muted" />
                    <div>
                      <span>Location</span>
                      <strong>{JOB.location} ({JOB.work_mode === 'remote' ? 'Remote' : 'Onsite'})</strong>
                    </div>
                  </div>
                  <div className="jd-meta-item">
                    <DollarSign size={18} className="text-muted" />
                    <div>
                      <span>Salary</span>
                      <strong>{JOB.salary}</strong>
                    </div>
                  </div>
                  <div className="jd-meta-item">
                    <Briefcase size={18} className="text-muted" />
                    <div>
                      <span>Experience</span>
                      <strong>{JOB.experience}</strong>
                    </div>
                  </div>
                  <div className="jd-meta-item">
                    <Clock size={18} className="text-muted" />
                    <div>
                      <span>Type</span>
                      <strong>{JOB.employment_type}</strong>
                    </div>
                  </div>
                </div>

                <div className="jd-badges">
                  {JOB.accessibility_friendly && (
                    <span className="badge-accessible"><Accessibility size={14} /> Accessibility Friendly</span>
                  )}
                  {JOB.disability_exclusive && (
                    <span className="badge-reserved">Reserved for PwD</span>
                  )}
                </div>
              </div>

              {/* Tabs */}
              <div className="jd-tabs">
                <button className={`jd-tab ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Overview</button>
                <button className={`jd-tab ${activeTab === 'accessibility' ? 'active' : ''}`} onClick={() => setActiveTab('accessibility')}>Accessibility Details</button>
                <button className={`jd-tab ${activeTab === 'company' ? 'active' : ''}`} onClick={() => setActiveTab('company')}>Company Profile</button>
              </div>

              {/* Tab Content */}
              <div className="jd-tab-content">
                {activeTab === 'overview' && (
                  <div className="animate-fade-in">
                    <section className="jd-section">
                      <h2>About the role</h2>
                      <p>{JOB.description}</p>
                    </section>
                    <section className="jd-section">
                      <h2>Responsibilities</h2>
                      <ul className="jd-list">
                        {JOB.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
                      </ul>
                    </section>
                    <section className="jd-section">
                      <h2>Requirements</h2>
                      <ul className="jd-list">
                        {JOB.requirements.map((r, i) => <li key={i}>{r}</li>)}
                      </ul>
                    </section>
                  </div>
                )}

                {activeTab === 'accessibility' && (
                  <div className="animate-fade-in">
                    <div className="acc-notice">
                      <Accessibility size={24} />
                      <p>This employer has specifically marked this job as accessible and provides the following accommodations.</p>
                    </div>
                    <div className="acc-grid">
                      {JOB.accommodations.map((acc, i) => (
                        <div key={i} className="acc-card">
                          <CheckCircle size={18} className="text-success" />
                          <div>
                            <strong>{acc.label}</strong>
                            <p>{acc.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'company' && (
                  <div className="animate-fade-in">
                    <section className="jd-section">
                      <h2>About {JOB.company}</h2>
                      <p>{JOB.company_desc}</p>
                      <Link to="#" className="btn-outline-sm mt-4">View Company Page <ExternalLink size={14} /></Link>
                    </section>
                  </div>
                )}
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="jd-sidebar">
              {/* Apply Card */}
              <div className="jd-apply-card">
                <div className="jd-match-panel">
                  <div className="match-score match--high">
                    <span className="match-num">{JOB.match_score}%</span>
                    <span className="match-label">Match</span>
                  </div>
                  <div className="match-text">
                    <strong>Great match!</strong>
                    <p>Your skills and accessibility preferences align well with this role.</p>
                  </div>
                </div>

                {!applied ? (
                  <button className="btn-primary w-full btn-lg" onClick={() => setShowApplyModal(true)}>
                    Apply Now
                  </button>
                ) : (
                  <div className="applied-success">
                    <CheckCircle size={20} /> Successfully Applied
                  </div>
                )}

                <div className="jd-action-row">
                  <button className={`btn-secondary flex-1 ${saved ? 'active' : ''}`} onClick={() => setSaved(!saved)}>
                    {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                    {saved ? 'Saved' : 'Save Job'}
                  </button>
                  <button className="btn-secondary flex-1">
                    <Share2 size={18} /> Share
                  </button>
                </div>
                
                <p className="posted-time">Posted {JOB.posted_date}</p>
              </div>

              {/* Apply Modal */}
              {showApplyModal && (
                <div className="modal-overlay" onClick={() => setShowApplyModal(false)}>
                  <div className="modal-content apply-modal" onClick={e => e.stopPropagation()}>
                    <div className="modal-header">
                      <h2>Apply to {JOB.company}</h2>
                      <button className="close-btn" onClick={() => setShowApplyModal(false)}>×</button>
                    </div>
                    <form onSubmit={handleApply} className="modal-body">
                      <div className="form-group">
                        <label>Selected Resume</label>
                        <div className="resume-selector">
                          <FileText size={20} className="text-primary" />
                          <span>{user?.full_name}_Resume.pdf</span>
                          <ChevronRight size={16} />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Cover Note (Optional)</label>
                        <textarea rows={4} placeholder="Why are you a good fit for this role?" />
                      </div>
                      <div className="form-actions">
                        <button type="button" className="btn-secondary" onClick={() => setShowApplyModal(false)}>Cancel</button>
                        <button type="submit" className="btn-primary">Submit Application</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
