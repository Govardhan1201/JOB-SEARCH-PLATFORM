import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search, MapPin, Briefcase, Bookmark, BookmarkCheck, ArrowRight,
  SlidersHorizontal, X, ChevronDown, Filter, CheckSquare, Square,
  Clock, DollarSign, Building2, Accessibility
} from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { DISABILITY_CATEGORIES, WORK_MODES, EMPLOYMENT_TYPES, INDUSTRIES, INDIA_STATES } from '../../lib/constants';
import './JobsPage.css';

const DEMO_JOBS = [
  { id: '1', title: 'Senior Data Analyst', company: 'Infosys Ltd.', location: 'Bengaluru', state: 'Karnataka', work_mode: 'remote', salary_min: 1200000, salary_max: 1800000, employment_type: 'full_time', experience_min: 3, experience_max: 6, skills_required: ['Python', 'SQL', 'Power BI', 'Excel'], industry: 'Information Technology', disability_exclusive: false, accessibility_friendly: true, accommodations_provided: ['screen_reader', 'remote_work'], screen_reader_compatible: true, match_score: 92, match_reasons: ['Remote-friendly', 'Screen reader compatible', 'Skill match: Python, SQL'], posted_days_ago: 2, openings: 3 },
  { id: '2', title: 'Content Writer', company: 'Times of India Group', location: 'Mumbai', state: 'Maharashtra', work_mode: 'hybrid', salary_min: 500000, salary_max: 800000, employment_type: 'full_time', experience_min: 1, experience_max: 3, skills_required: ['Content Writing', 'SEO', 'Research'], industry: 'Media & Entertainment', disability_exclusive: true, accessibility_friendly: true, accommodations_provided: ['flexible_hours', 'written_comm'], screen_reader_compatible: false, match_score: 88, match_reasons: ['Disability reserved role', 'Flexible hours available', 'Writing skills match'], posted_days_ago: 1, openings: 2 },
  { id: '3', title: 'Customer Experience Associate', company: 'HDFC Bank', location: 'Delhi NCR', state: 'Delhi (NCT)', work_mode: 'onsite', salary_min: 350000, salary_max: 550000, employment_type: 'full_time', experience_min: 0, experience_max: 2, skills_required: ['Customer Support', 'Communication', 'MS Office'], industry: 'Banking & Finance', disability_exclusive: false, accessibility_friendly: true, accommodations_provided: ['sign_language', 'wheelchair', 'elevator'], screen_reader_compatible: false, match_score: 75, match_reasons: ['Sign language interpreter available', 'Wheelchair accessible', 'Entry-level role'], posted_days_ago: 3, openings: 5 },
  { id: '4', title: 'UI/UX Designer', company: 'Razorpay', location: 'Bengaluru', state: 'Karnataka', work_mode: 'remote', salary_min: 1500000, salary_max: 2200000, employment_type: 'full_time', experience_min: 2, experience_max: 5, skills_required: ['UI/UX Design', 'Figma', 'User Research'], industry: 'Information Technology', disability_exclusive: false, accessibility_friendly: true, accommodations_provided: ['remote_work', 'flexible_hours'], screen_reader_compatible: true, match_score: 80, match_reasons: ['Remote work possible', 'Flexible hours', 'Design skills match'], posted_days_ago: 5, openings: 1 },
  { id: '5', title: 'Junior Accountant', company: 'Deloitte India', location: 'Pune', state: 'Maharashtra', work_mode: 'onsite', salary_min: 400000, salary_max: 600000, employment_type: 'full_time', experience_min: 0, experience_max: 2, skills_required: ['Accounting', 'Tally', 'Excel'], industry: 'Banking & Finance', disability_exclusive: true, accessibility_friendly: true, accommodations_provided: ['wheelchair', 'elevator', 'ergonomic'], screen_reader_compatible: false, match_score: 78, match_reasons: ['Disability reserved role', 'Wheelchair accessible office', 'Accounting skills match'], posted_days_ago: 4, openings: 3 },
  { id: '6', title: 'Software Test Engineer', company: 'Wipro Technologies', location: 'Hyderabad', state: 'Telangana', work_mode: 'remote', salary_min: 800000, salary_max: 1200000, employment_type: 'contract', experience_min: 2, experience_max: 4, skills_required: ['Quality Assurance', 'Python', 'Selenium'], industry: 'Information Technology', disability_exclusive: false, accessibility_friendly: true, accommodations_provided: ['remote_work', 'screen_reader', 'magnification'], screen_reader_compatible: true, match_score: 85, match_reasons: ['Fully remote', 'Assistive tech support', 'QA skills match'], posted_days_ago: 7, openings: 4 },
  { id: '7', title: 'Graphic Designer', company: 'Myntra', location: 'Bengaluru', state: 'Karnataka', work_mode: 'hybrid', salary_min: 600000, salary_max: 900000, employment_type: 'full_time', experience_min: 1, experience_max: 3, skills_required: ['Graphic Design', 'Figma', 'Adobe Creative Suite'], industry: 'Retail & E-commerce', disability_exclusive: false, accessibility_friendly: true, accommodations_provided: ['flexible_hours', 'remote_work'], screen_reader_compatible: false, match_score: 70, match_reasons: ['Hybrid work available', 'Design skills match'], posted_days_ago: 6, openings: 2 },
  { id: '8', title: 'HR Executive', company: 'Accenture India', location: 'Chennai', state: 'Tamil Nadu', work_mode: 'hybrid', salary_min: 500000, salary_max: 700000, employment_type: 'full_time', experience_min: 1, experience_max: 3, skills_required: ['Human Resources', 'Communication', 'MS Office'], industry: 'Human Resources', disability_exclusive: true, accessibility_friendly: true, accommodations_provided: ['wheelchair', 'elevator', 'flexible_hours', 'job_coach'], screen_reader_compatible: false, match_score: 65, match_reasons: ['Disability reserved role', 'Accessible office', 'HR skills match'], posted_days_ago: 8, openings: 2 },
  { id: '9', title: 'Data Entry Specialist', company: 'Government of Maharashtra', location: 'Mumbai', state: 'Maharashtra', work_mode: 'onsite', salary_min: 250000, salary_max: 380000, employment_type: 'full_time', experience_min: 0, experience_max: 1, skills_required: ['Data Entry', 'MS Office', 'Typing'], industry: 'Government & Public Sector', disability_exclusive: true, accessibility_friendly: true, accommodations_provided: ['wheelchair', 'elevator', 'parking', 'restroom'], screen_reader_compatible: false, match_score: 60, match_reasons: ['Government reserved post', 'Accessible premises', 'Fresher role'], posted_days_ago: 10, openings: 10 },
  { id: '10', title: 'Technical Writer', company: 'Microsoft India', location: 'Hyderabad', state: 'Telangana', work_mode: 'remote', salary_min: 1000000, salary_max: 1400000, employment_type: 'full_time', experience_min: 2, experience_max: 5, skills_required: ['Content Writing', 'Research', 'Communication'], industry: 'Information Technology', disability_exclusive: false, accessibility_friendly: true, accommodations_provided: ['remote_work', 'screen_reader', 'captions', 'flexible_hours'], screen_reader_compatible: true, match_score: 90, match_reasons: ['Fully remote', 'Screen reader compatible', 'Writing skills match', 'Captions available'], posted_days_ago: 1, openings: 2 },
  { id: '11', title: 'Research Analyst', company: 'NASSCOM', location: 'Delhi NCR', state: 'Delhi (NCT)', work_mode: 'hybrid', salary_min: 700000, salary_max: 1000000, employment_type: 'full_time', experience_min: 1, experience_max: 3, skills_required: ['Research', 'Data Analysis', 'Excel'], industry: 'Research & Development', disability_exclusive: false, accessibility_friendly: true, accommodations_provided: ['flexible_hours', 'written_comm'], screen_reader_compatible: false, match_score: 72, match_reasons: ['Hybrid work', 'Flexible hours', 'Research skills match'], posted_days_ago: 9, openings: 1 },
  { id: '12', title: 'Social Media Manager', company: 'Flipkart', location: 'Bengaluru', state: 'Karnataka', work_mode: 'remote', salary_min: 600000, salary_max: 900000, employment_type: 'full_time', experience_min: 1, experience_max: 3, skills_required: ['Social Media', 'Digital Marketing', 'Content Writing'], industry: 'Retail & E-commerce', disability_exclusive: false, accessibility_friendly: true, accommodations_provided: ['remote_work', 'flexible_hours'], screen_reader_compatible: true, match_score: 77, match_reasons: ['Fully remote', 'Marketing skills match'], posted_days_ago: 12, openings: 1 },
];

const EXPERIENCE_RANGES = [
  { label: 'Fresher (0–1 yr)', min: 0, max: 1 },
  { label: '1–3 years', min: 1, max: 3 },
  { label: '3–5 years', min: 3, max: 5 },
  { label: '5+ years', min: 5, max: 99 },
];

export const JobsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [filterLocation, setFilterLocation] = useState(searchParams.get('location') || '');
  const [showFilters, setShowFilters] = useState(false);
  const [savedJobs, setSavedJobs] = useState<string[]>([]);

  // Filters
  const [selectedDisabilities, setSelectedDisabilities] = useState<string[]>([]);
  const [selectedWorkModes, setSelectedWorkModes] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedExperience, setSelectedExperience] = useState<string>('');
  const [selectedState, setSelectedState] = useState('');
  const [disabilityOnly, setDisabilityOnly] = useState(false);
  const [accessibleOnly, setAccessibleOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('match');

  const toggleSave = (jobId: string) => {
    setSavedJobs(prev =>
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  const toggleArr = (arr: string[], val: string, setter: (a: string[]) => void) => {
    setter(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]);
  };

  const clearAllFilters = () => {
    setSelectedDisabilities([]); setSelectedWorkModes([]); setSelectedTypes([]);
    setSelectedExperience(''); setSelectedState('');
    setDisabilityOnly(false); setAccessibleOnly(false); setVerifiedOnly(false);
    setSearchQuery(''); setFilterLocation('');
  };

  // Filter jobs
  let filteredJobs = DEMO_JOBS.filter(job => {
    if (searchQuery && !job.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !job.company.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !job.skills_required.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))) return false;
    if (filterLocation && !job.location.toLowerCase().includes(filterLocation.toLowerCase()) && job.work_mode !== 'remote') return false;
    if (selectedWorkModes.length && !selectedWorkModes.includes(job.work_mode)) return false;
    if (selectedTypes.length && !selectedTypes.includes(job.employment_type)) return false;
    if (selectedState && job.state !== selectedState && job.work_mode !== 'remote') return false;
    if (disabilityOnly && !job.disability_exclusive) return false;
    if (accessibleOnly && !job.accessibility_friendly) return false;
    return true;
  });

  // Sort
  if (sortBy === 'match') filteredJobs = [...filteredJobs].sort((a, b) => b.match_score - a.match_score);
  else if (sortBy === 'recent') filteredJobs = [...filteredJobs].sort((a, b) => a.posted_days_ago - b.posted_days_ago);
  else if (sortBy === 'salary') filteredJobs = [...filteredJobs].sort((a, b) => b.salary_max - a.salary_max);

  const activeFilterCount = selectedDisabilities.length + selectedWorkModes.length + selectedTypes.length +
    (selectedExperience ? 1 : 0) + (selectedState ? 1 : 0) +
    (disabilityOnly ? 1 : 0) + (accessibleOnly ? 1 : 0) + (verifiedOnly ? 1 : 0);

  const formatSalary = (min: number, max: number) => {
    const fmt = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(0)}L` : `₹${(n / 1000).toFixed(0)}K`;
    return `${fmt(min)} – ${fmt(max)}/yr`;
  };

  const getMatchColor = (score: number) => score >= 80 ? 'match--high' : score >= 60 ? 'match--mid' : 'match--low';

  return (
    <div className="jobs-page">
      <Header />
      <main id="main-content">
        {/* Search Bar */}
        <div className="jobs-search-bar">
          <div className="container">
            <form className="jobs-search-form" onSubmit={e => { e.preventDefault(); }}>
              <div className="search-field">
                <Search size={18} className="sf-icon" aria-hidden="true" />
                <input
                  type="search"
                  id="jobs-search"
                  placeholder="Job title, skill, company…"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  aria-label="Search jobs by title, skill, or company"
                />
              </div>
              <div className="search-sep" aria-hidden="true" />
              <div className="search-field">
                <MapPin size={18} className="sf-icon" aria-hidden="true" />
                <input
                  type="text"
                  id="jobs-location"
                  placeholder="City or Remote"
                  value={filterLocation}
                  onChange={e => setFilterLocation(e.target.value)}
                  aria-label="Filter by location"
                />
              </div>
              <button type="submit" className="search-submit-btn">Search</button>
              <button
                type="button"
                className={`filter-toggle-btn ${showFilters ? 'active' : ''}`}
                onClick={() => setShowFilters(!showFilters)}
                aria-expanded={showFilters}
                aria-label={`${showFilters ? 'Hide' : 'Show'} filters${activeFilterCount > 0 ? ` (${activeFilterCount} active)` : ''}`}
              >
                <SlidersHorizontal size={18} />
                Filters
                {activeFilterCount > 0 && <span className="filter-badge">{activeFilterCount}</span>}
              </button>
            </form>
          </div>
        </div>

        <div className="container">
          <div className="jobs-layout">
            {/* Filter Sidebar */}
            <aside className={`filter-sidebar ${showFilters ? 'open' : ''}`} aria-label="Job filters">
              <div className="filter-sidebar-header">
                <h2>Filter Jobs</h2>
                {activeFilterCount > 0 && (
                  <button type="button" className="clear-filters-btn" onClick={clearAllFilters}>
                    Clear all ({activeFilterCount})
                  </button>
                )}
              </div>

              {/* Special Toggles */}
              <div className="filter-section">
                <h3>Job Type</h3>
                <label className="filter-toggle-label">
                  <input type="checkbox" checked={disabilityOnly} onChange={e => setDisabilityOnly(e.target.checked)} />
                  <span className="toggle-pill">Disability Reserved Only</span>
                </label>
                <label className="filter-toggle-label">
                  <input type="checkbox" checked={accessibleOnly} onChange={e => setAccessibleOnly(e.target.checked)} />
                  <span className="toggle-pill">Accessible Jobs Only</span>
                </label>
                <label className="filter-toggle-label">
                  <input type="checkbox" checked={verifiedOnly} onChange={e => setVerifiedOnly(e.target.checked)} />
                  <span className="toggle-pill">Verified Employers Only</span>
                </label>
              </div>

              {/* Work Mode */}
              <div className="filter-section">
                <h3>Work Mode</h3>
                {WORK_MODES.map(mode => (
                  <label key={mode.value} className="filter-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedWorkModes.includes(mode.value)}
                      onChange={() => toggleArr(selectedWorkModes, mode.value, setSelectedWorkModes)}
                    />
                    <span>{mode.label}</span>
                  </label>
                ))}
              </div>

              {/* Disability Category */}
              <div className="filter-section">
                <h3>Disability Category</h3>
                {DISABILITY_CATEGORIES.map(cat => (
                  <label key={cat.id} className="filter-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedDisabilities.includes(cat.id)}
                      onChange={() => toggleArr(selectedDisabilities, cat.id, setSelectedDisabilities)}
                    />
                    <span>{cat.icon} {cat.label}</span>
                  </label>
                ))}
              </div>

              {/* Experience */}
              <div className="filter-section">
                <h3>Experience</h3>
                {EXPERIENCE_RANGES.map(range => (
                  <label key={range.label} className="filter-radio">
                    <input
                      type="radio"
                      name="experience"
                      checked={selectedExperience === range.label}
                      onChange={() => setSelectedExperience(range.label)}
                    />
                    <span>{range.label}</span>
                  </label>
                ))}
              </div>

              {/* Location */}
              <div className="filter-section">
                <h3>State</h3>
                <select
                  value={selectedState}
                  onChange={e => setSelectedState(e.target.value)}
                  aria-label="Filter by state"
                  className="filter-select"
                >
                  <option value="">All States</option>
                  {INDIA_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {/* Employment Type */}
              <div className="filter-section">
                <h3>Employment Type</h3>
                {EMPLOYMENT_TYPES.map(type => (
                  <label key={type.value} className="filter-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(type.value)}
                      onChange={() => toggleArr(selectedTypes, type.value, setSelectedTypes)}
                    />
                    <span>{type.label}</span>
                  </label>
                ))}
              </div>
            </aside>

            {/* Jobs Main */}
            <div className="jobs-main">
              {/* Results header */}
              <div className="jobs-results-header">
                <div className="jobs-count">
                  <strong>{filteredJobs.length}</strong> jobs found
                  {(searchQuery || filterLocation) && (
                    <span className="search-context">
                      {searchQuery && <> for "<em>{searchQuery}</em>"</>}
                      {filterLocation && <> in <em>{filterLocation}</em></>}
                    </span>
                  )}
                </div>
                <div className="jobs-sort">
                  <label htmlFor="sort-select" className="sort-label">Sort by:</label>
                  <select id="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)} className="sort-select">
                    <option value="match">Best Match</option>
                    <option value="recent">Most Recent</option>
                    <option value="salary">Highest Salary</option>
                  </select>
                </div>
              </div>

              {/* Job Cards */}
              {filteredJobs.length === 0 ? (
                <div className="jobs-empty">
                  <Briefcase size={48} aria-hidden="true" />
                  <h3>No jobs match your filters</h3>
                  <p>Try removing some filters or broadening your search.</p>
                  <button type="button" className="btn-outline-sm" onClick={clearAllFilters}>Clear all filters</button>
                </div>
              ) : (
                <div className="job-cards-list" role="list" aria-label={`${filteredJobs.length} job listings`}>
                  {filteredJobs.map(job => (
                    <article key={job.id} className="job-list-card" role="listitem" aria-label={`${job.title} at ${job.company}`}>
                      <div className="jlc-main">
                        <div className="jlc-logo" aria-hidden="true">{job.company[0]}</div>
                        <div className="jlc-content">
                          <div className="jlc-top">
                            <div className="jlc-title-row">
                              <h3 className="jlc-title">
                                <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                              </h3>
                              {job.disability_exclusive && (
                                <span className="badge-reserved" aria-label="Reserved for persons with disabilities">Reserved</span>
                              )}
                              {job.accessibility_friendly && !job.disability_exclusive && (
                                <span className="badge-accessible" aria-label="Accessibility friendly job">Accessible</span>
                              )}
                            </div>
                            <p className="jlc-company">
                              <Building2 size={14} aria-hidden="true" /> {job.company}
                            </p>
                          </div>

                          <div className="jlc-meta">
                            <span className="jlc-meta-item">
                              <MapPin size={14} aria-hidden="true" /> {job.location}
                            </span>
                            <span className={`jlc-mode mode-${job.work_mode}`}>
                              {job.work_mode === 'remote' ? '🌐 Remote' : job.work_mode === 'hybrid' ? '🔀 Hybrid' : '🏢 On-site'}
                            </span>
                            <span className="jlc-meta-item">
                              <Clock size={14} aria-hidden="true" /> {EMPLOYMENT_TYPES.find(t => t.value === job.employment_type)?.label}
                            </span>
                            <span className="jlc-meta-item">
                              <DollarSign size={14} aria-hidden="true" /> {formatSalary(job.salary_min, job.salary_max)}
                            </span>
                          </div>

                          <div className="jlc-tags">
                            {job.skills_required.slice(0, 3).map(skill => (
                              <span key={skill} className="skill-tag">{skill}</span>
                            ))}
                            {job.screen_reader_compatible && (
                              <span className="acc-tag" aria-label="Screen reader compatible">
                                <Accessibility size={12} /> Screen Reader OK
                              </span>
                            )}
                            {job.accommodations_provided?.includes('remote_work') && (
                              <span className="acc-tag">Remote Option</span>
                            )}
                          </div>
                        </div>

                        <div className="jlc-right">
                          <div className={`match-score ${getMatchColor(job.match_score)}`} aria-label={`${job.match_score}% match score`}>
                            <span className="match-num">{job.match_score}%</span>
                            <span className="match-label">Match</span>
                          </div>

                          <div className="jlc-actions">
                            <button
                              type="button"
                              className={`save-btn ${savedJobs.includes(job.id) ? 'saved' : ''}`}
                              onClick={() => toggleSave(job.id)}
                              aria-label={savedJobs.includes(job.id) ? 'Remove from saved jobs' : 'Save job'}
                              aria-pressed={savedJobs.includes(job.id)}
                            >
                              {savedJobs.includes(job.id) ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                            </button>
                            <Link to={`/jobs/${job.id}`} className="view-job-btn">
                              View <ArrowRight size={14} aria-hidden="true" />
                            </Link>
                          </div>

                          <span className="jlc-posted" aria-label={`Posted ${job.posted_days_ago} days ago`}>
                            {job.posted_days_ago === 1 ? 'Posted today' : `${job.posted_days_ago}d ago`}
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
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
