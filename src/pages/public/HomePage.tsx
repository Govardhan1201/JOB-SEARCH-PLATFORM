import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, MapPin, ArrowRight, CheckCircle, Shield, Users, Briefcase,
  Star, ChevronRight, Eye, Accessibility, Award, Building2
} from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { DISABILITY_CATEGORIES } from '../../lib/constants';
import './HomePage.css';

const STATS = [
  { value: '8,500+', label: 'Verified Job Seekers', icon: <Users size={24} /> },
  { value: '1,200+', label: 'Inclusive Employers', icon: <Building2 size={24} /> },
  { value: '3,800+', label: 'Active Openings', icon: <Briefcase size={24} /> },
  { value: '94%', label: 'Placement Satisfaction', icon: <Star size={24} /> },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Create Your Profile',
    description: 'Build a professional profile with your skills, experience, and accessibility preferences. Upload your disability certificate for a verified badge.',
    icon: <Users size={28} />,
  },
  {
    step: '02',
    title: 'Discover Matching Jobs',
    description: 'Our smart matching engine surfaces jobs that fit your disability type, accessibility needs, work mode preference, and skill set.',
    icon: <Search size={28} />,
  },
  {
    step: '03',
    title: 'Apply with Confidence',
    description: 'Apply to verified inclusive employers who have specified the accommodations they provide. Track your applications in real time.',
    icon: <CheckCircle size={28} />,
  },
  {
    step: '04',
    title: 'Get Hired',
    description: 'Connect with employers who value your abilities. Participate in accessible interviews with support tailored to your needs.',
    icon: <Award size={28} />,
  },
];

const FEATURED_JOBS = [
  {
    id: '1',
    title: 'Senior Data Analyst',
    company: 'Infosys Ltd.',
    location: 'Bengaluru / Remote',
    type: 'Full-time',
    salary: '₹12L – ₹18L/yr',
    tags: ['Remote-friendly', 'Screen Reader OK'],
    exclusive: false,
    accessible: true,
    match: 92,
  },
  {
    id: '2',
    title: 'Content Writer',
    company: 'Times of India Group',
    location: 'Mumbai / Hybrid',
    type: 'Full-time',
    salary: '₹5L – ₹8L/yr',
    tags: ['Disability Reserved', 'Flexible Hours'],
    exclusive: true,
    accessible: true,
    match: 88,
  },
  {
    id: '3',
    title: 'Customer Experience Associate',
    company: 'HDFC Bank',
    location: 'Delhi NCR',
    type: 'Full-time',
    salary: '₹3.5L – ₹5.5L/yr',
    tags: ['Sign Language Support', 'Accessible Office'],
    exclusive: false,
    accessible: true,
    match: 85,
  },
  {
    id: '4',
    title: 'UI/UX Designer',
    company: 'Razorpay',
    location: 'Bengaluru / Remote',
    type: 'Full-time',
    salary: '₹15L – ₹22L/yr',
    tags: ['Remote', 'Inclusive Team'],
    exclusive: false,
    accessible: true,
    match: 80,
  },
  {
    id: '5',
    title: 'Junior Accountant',
    company: 'Deloitte India',
    location: 'Pune',
    type: 'Full-time',
    salary: '₹4L – ₹6L/yr',
    tags: ['Wheelchair Accessible', 'Flexible Hours'],
    exclusive: true,
    accessible: true,
    match: 78,
  },
  {
    id: '6',
    title: 'Software Test Engineer',
    company: 'Wipro Technologies',
    location: 'Hyderabad / Remote',
    type: 'Contract',
    salary: '₹8L – ₹12L/yr',
    tags: ['Remote Option', 'Assistive Tech Provided'],
    exclusive: false,
    accessible: true,
    match: 75,
  },
];

const TESTIMONIALS = [
  {
    quote: "EnableWork helped me find a remote role that works with my assistive technology. The employer already had screen reader-compatible systems ready. I didn't have to explain myself from scratch.",
    name: 'Arjun Mehta',
    role: 'Data Analyst, Infosys',
    disability: 'Visual Impairment',
    avatar: 'A',
  },
  {
    quote: "As an employer, the platform helped us find exceptional candidates we would have overlooked. The verification system gave us confidence and the applicant pipeline tools are genuinely useful.",
    name: 'Priya Sharma',
    role: 'HR Director, HDFC Bank',
    type: 'employer',
    avatar: 'P',
  },
  {
    quote: "I found my current job through EnableWork's disability-exclusive listings. The whole process was respectful and the employer knew exactly what accommodations I needed from day one.",
    name: 'Kavitha Rajan',
    role: 'Content Writer, TOI',
    disability: 'Hearing Impairment',
    avatar: 'K',
  },
];

const EMPLOYERS = [
  'Infosys', 'TCS', 'Wipro', 'HDFC Bank', 'Deloitte', 'Accenture',
  'Times Group', 'Razorpay', 'Myntra', 'Flipkart',
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLocation, setSearchLocation] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/jobs?q=${encodeURIComponent(searchQuery)}&location=${encodeURIComponent(searchLocation)}`);
  };

  return (
    <div className="home-page">
      <Header />

      <main id="main-content">
        {/* ─── Hero ─── */}
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="container">
            <div className="hero-content">
              <div className="hero-badge">
                <Shield size={16} aria-hidden="true" />
                <span>RPWD Act 2016 — Benchmark Disability Listings Available</span>
              </div>

              <h1 id="hero-heading">
                Find jobs built<br />
                <span className="hero-accent">around your abilities.</span>
              </h1>

              <p className="hero-subtitle">
                EnableWork is India's professional hiring platform for persons with disabilities.
                Discover verified accessible employers, smart-matched opportunities,
                and an end-to-end inclusive hiring experience.
              </p>

              {/* Search Bar */}
              <form className="hero-search" onSubmit={handleSearch} role="search">
                <div className="search-field">
                  <Search size={20} className="search-icon" aria-hidden="true" />
                  <input
                    type="search"
                    id="hero-search-input"
                    placeholder="Job title, skill, or keyword"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    aria-label="Search jobs by title, skill, or keyword"
                  />
                </div>
                <div className="search-divider" aria-hidden="true" />
                <div className="search-field">
                  <MapPin size={20} className="search-icon" aria-hidden="true" />
                  <input
                    type="text"
                    id="hero-location-input"
                    placeholder="City or Remote"
                    value={searchLocation}
                    onChange={e => setSearchLocation(e.target.value)}
                    aria-label="Filter by location"
                  />
                </div>
                <button type="submit" className="search-btn">
                  Search Jobs
                </button>
              </form>

              {/* Quick Filters */}
              <div className="hero-quick-filters" aria-label="Quick job filters">
                <span className="quick-label">Quick search:</span>
                {['Remote Jobs', 'Disability Reserved', 'Screen Reader OK', 'Wheel-chair Accessible'].map(tag => (
                  <Link
                    key={tag}
                    to={`/jobs?filter=${encodeURIComponent(tag)}`}
                    className="quick-tag"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="hero-card-mockup">
                <div className="mockup-card">
                  <div className="mockup-avatar">A</div>
                  <div>
                    <div className="mockup-name">Arjun Mehta</div>
                    <div className="mockup-role">Data Analyst</div>
                  </div>
                  <div className="mockup-verified">✓ Verified</div>
                </div>
                <div className="mockup-match">
                  <div className="match-bar">
                    <div className="match-fill" style={{ width: '92%' }} />
                  </div>
                  <span>92% match — Senior Data Analyst @ Infosys</span>
                </div>
                <div className="mockup-tags">
                  <span className="m-tag m-tag--green">Remote OK</span>
                  <span className="m-tag m-tag--blue">Screen Reader</span>
                  <span className="m-tag m-tag--gold">Verified</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Stats ─── */}
        <section className="stats-section" aria-labelledby="stats-heading">
          <div className="container">
            <h2 id="stats-heading" className="sr-only">Platform Statistics</h2>
            <div className="stats-grid">
              {STATS.map(stat => (
                <div key={stat.label} className="stat-card">
                  <div className="stat-icon" aria-hidden="true">{stat.icon}</div>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Disability Category Browsing ─── */}
        <section className="categories-section" aria-labelledby="categories-heading">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 id="categories-heading">Browse by Disability Category</h2>
                <p>Find jobs curated for your specific accessibility needs and disability type.</p>
              </div>
              <Link to="/jobs" className="section-link">
                View all jobs <ChevronRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="categories-grid">
              {DISABILITY_CATEGORIES.map(cat => (
                <Link
                  key={cat.id}
                  to={`/jobs?disability=${cat.id}`}
                  className="category-card"
                  aria-label={`Browse jobs for ${cat.label}`}
                >
                  <span className="category-icon" role="img" aria-label={cat.label}>{cat.icon}</span>
                  <span className="category-label">{cat.label}</span>
                  <span className="category-desc">{cat.description}</span>
                  <ArrowRight size={16} className="category-arrow" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Featured Jobs ─── */}
        <section className="featured-jobs-section" aria-labelledby="featured-heading">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 id="featured-heading">Featured Opportunities</h2>
                <p>Verified inclusive employers actively seeking candidates.</p>
              </div>
              <Link to="/jobs" className="section-link">
                All jobs <ChevronRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="jobs-grid">
              {FEATURED_JOBS.map(job => (
                <article key={job.id} className="job-card" aria-label={`${job.title} at ${job.company}`}>
                  <div className="job-card-header">
                    <div className="company-logo-placeholder" aria-hidden="true">
                      {job.company[0]}
                    </div>
                    <div>
                      <h3 className="job-title">
                        <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                      </h3>
                      <p className="job-company">{job.company}</p>
                    </div>
                    {job.exclusive && (
                      <span className="exclusive-badge" aria-label="Disability reserved position">
                        Reserved
                      </span>
                    )}
                  </div>

                  <div className="job-meta">
                    <span className="job-meta-item">
                      <MapPin size={14} aria-hidden="true" /> {job.location}
                    </span>
                    <span className="job-meta-item">
                      <Briefcase size={14} aria-hidden="true" /> {job.type}
                    </span>
                  </div>

                  <div className="job-salary">{job.salary}</div>

                  <div className="job-tags">
                    {job.tags.map(tag => (
                      <span key={tag} className="job-tag">{tag}</span>
                    ))}
                  </div>

                  <div className="job-card-footer">
                    <div className="match-indicator">
                      <div className="match-ring">
                        <span>{job.match}%</span>
                      </div>
                      <span className="match-text">Match</span>
                    </div>
                    <Link to={`/jobs/${job.id}`} className="btn-job-view">
                      View Job <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="jobs-cta">
              <Link to="/jobs" className="btn btn-primary btn-lg">
                Browse All {3800}+ Jobs <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ─── How It Works ─── */}
        <section className="how-section" aria-labelledby="how-heading">
          <div className="container">
            <div className="section-header section-header--centered">
              <h2 id="how-heading">How EnableWork Works</h2>
              <p>From profile creation to job offer — a transparent, accessible process.</p>
            </div>

            <div className="steps-grid">
              {HOW_IT_WORKS_STEPS.map((step, i) => (
                <div key={i} className="step-card">
                  <div className="step-number" aria-hidden="true">{step.step}</div>
                  <div className="step-icon" aria-hidden="true">{step.icon}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>

            <div className="how-cta">
              <Link to="/register" className="btn btn-primary btn-lg">
                Create Your Free Profile
              </Link>
              <Link to="/how-it-works" className="btn btn-outline btn-lg">
                Learn More
              </Link>
            </div>
          </div>
        </section>

        {/* ─── Trust Banner ─── */}
        <section className="trust-section" aria-labelledby="trust-heading">
          <div className="container">
            <div className="trust-banner">
              <div className="trust-item">
                <Shield size={24} aria-hidden="true" />
                <div>
                  <strong>Government Certificate Verified</strong>
                  <span>UDID card and disability certificates reviewed by our team</span>
                </div>
              </div>
              <div className="trust-item">
                <Eye size={24} aria-hidden="true" />
                <div>
                  <strong>Privacy by Design</strong>
                  <span>Choose exactly what disability information employers can see</span>
                </div>
              </div>
              <div className="trust-item">
                <Accessibility size={24} aria-hidden="true" />
                <div>
                  <strong>Accessibility-First Platform</strong>
                  <span>WCAG 2.1 AA compliant — built for all assistive technologies</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Testimonials ─── */}
        <section className="testimonials-section" aria-labelledby="testimonials-heading">
          <div className="container">
            <div className="section-header section-header--centered">
              <h2 id="testimonials-heading">Real Stories, Real Impact</h2>
              <p>From the people who use EnableWork every day.</p>
            </div>

            <div className="testimonials-grid">
              {TESTIMONIALS.map((t, i) => (
                <blockquote key={i} className="testimonial-card">
                  <p className="testimonial-quote">"{t.quote}"</p>
                  <footer className="testimonial-footer">
                    <div className="testimonial-avatar" aria-hidden="true">{t.avatar}</div>
                    <div>
                      <cite className="testimonial-name">{t.name}</cite>
                      <span className="testimonial-role">{t.role}</span>
                      {t.disability && (
                        <span className="testimonial-disability">{t.disability}</span>
                      )}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Employer CTA ─── */}
        <section className="employer-cta-section" aria-labelledby="employer-cta-heading">
          <div className="container">
            <div className="employer-cta-card">
              <div className="employer-cta-content">
                <h2 id="employer-cta-heading">Hire Diverse, Inclusive Talent</h2>
                <p>
                  Post jobs on EnableWork and connect with over 8,500 verified professionals with disabilities.
                  Specify your accessibility offerings and get matched with the right candidates.
                </p>
                <div className="employer-cta-features">
                  <span>✓ Verified candidate profiles</span>
                  <span>✓ Disability-smart filtering</span>
                  <span>✓ Applicant pipeline management</span>
                  <span>✓ RPWD Act compliance support</span>
                </div>
                <div className="employer-cta-actions">
                  <Link to="/register" className="btn btn-white btn-lg">
                    Post Your First Job — Free
                  </Link>
                  <Link to="/employers" className="btn btn-outline-white btn-lg">
                    Learn More
                  </Link>
                </div>
              </div>
              <div className="employer-logos" aria-hidden="true">
                <p className="employer-logos-label">Trusted by leading employers</p>
                <div className="employer-logo-grid">
                  {EMPLOYERS.map(e => (
                    <div key={e} className="employer-logo-chip">{e}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
