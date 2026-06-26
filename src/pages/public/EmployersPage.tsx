import React from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck, Target, Zap, HeartHandshake, ArrowRight,
  CheckCircle, Star, Building2, Users, TrendingUp, Shield
} from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import './EmployersPage.css';

const WHY_CARDS = [
  {
    icon: <BadgeCheck size={28} />,
    title: 'Pre-Verified Candidates',
    desc: 'Every candidate has a government-issued disability certificate verified by our team. You see only genuine, qualified applicants.',
  },
  {
    icon: <Shield size={28} />,
    title: 'CSR & RPWD Compliance',
    desc: 'Meet your Rights of Persons with Disabilities Act 2016 obligations and CSR diversity targets with documented hiring records.',
  },
  {
    icon: <Zap size={28} />,
    title: 'Smart Skill Matching',
    desc: 'Our matching engine surfaces candidates whose skills, experience, and accessibility needs align perfectly with your role.',
  },
  {
    icon: <HeartHandshake size={28} />,
    title: 'Dedicated Support',
    desc: 'Get onboarding assistance, accessibility workplace audits, and ongoing compliance guidance from our expert team.',
  },
];

const STEPS = [
  { num: '01', title: 'Create Employer Account', desc: 'Sign up in minutes. Add your company profile, logo, and accessibility statement.' },
  { num: '02', title: 'Post Accessible Job Listing', desc: 'Fill out our inclusive job form — accommodations, work mode, and accessibility details required.' },
  { num: '03', title: 'Review Verified Applicants', desc: 'Browse candidates with verified disability certificates and match scores tailored to your role.' },
];

const TESTIMONIALS = [
  {
    name: 'Anita Rao',
    company: 'Infosys Ltd.',
    role: 'Head of Diversity & Inclusion',
    quote: 'EnableWork helped us hire 40 verified PwD candidates in one quarter. The platform made it effortless to find skilled, pre-screened talent.',
    rating: 5,
  },
  {
    name: 'Rahul Mehra',
    company: 'HDFC Bank',
    role: 'HR Business Partner',
    quote: 'The accessibility details on each job posting have transformed how we think about inclusive hiring. Our RPWD compliance score went up significantly.',
    rating: 5,
  },
  {
    name: 'Priya Nair',
    company: 'Wipro Technologies',
    role: 'Talent Acquisition Lead',
    quote: 'The candidate quality is exceptional. Pre-verified profiles with real skills — it cut our screening time by 60%.',
    rating: 5,
  },
];

const STATS = [
  { value: '10,000+', label: 'Verified Candidates' },
  { value: '500+', label: 'Companies Hiring' },
  { value: '4.8★', label: 'Employer Rating' },
  { value: '95%', label: 'Placement Rate' },
];

export const EmployersPage: React.FC = () => {
  return (
    <div className="employers-page">
      <Header />
      <main id="main-content">

        {/* Hero */}
        <section className="ep-hero">
          <div className="container">
            <div className="ep-hero-content">
              <div className="ep-hero-text">
                <span className="ep-eyebrow">For Employers</span>
                <h1>Hire Verified, Skilled,<br />& Diverse Talent</h1>
                <p>Access India's largest pool of government-verified candidates with disabilities. Build an inclusive workforce, meet RPWD Act compliance, and make real impact.</p>
                <div className="ep-hero-ctas">
                  <Link to="/register?role=employer" className="ep-btn-primary">
                    Post a Job Free <ArrowRight size={18} />
                  </Link>
                  <Link to="/how-it-works" className="ep-btn-outline">
                    See How It Works
                  </Link>
                </div>
              </div>
              <div className="ep-hero-stats">
                {STATS.map(s => (
                  <div key={s.label} className="ep-stat-card">
                    <span className="ep-stat-value">{s.value}</span>
                    <span className="ep-stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why EnableWork */}
        <section className="ep-why">
          <div className="container">
            <div className="ep-section-header">
              <h2>Why Employers Choose EnableWork</h2>
              <p>Everything you need to build a truly inclusive workforce — in one platform.</p>
            </div>
            <div className="ep-why-grid">
              {WHY_CARDS.map(card => (
                <div key={card.title} className="ep-why-card">
                  <div className="ep-why-icon">{card.icon}</div>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How to Post */}
        <section className="ep-steps">
          <div className="container">
            <div className="ep-section-header">
              <h2>Start Hiring in 3 Simple Steps</h2>
              <p>From registration to receiving applications in under 10 minutes.</p>
            </div>
            <div className="ep-steps-row">
              {STEPS.map((step, i) => (
                <React.Fragment key={step.num}>
                  <div className="ep-step">
                    <div className="ep-step-num">{step.num}</div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                  {i < STEPS.length - 1 && <div className="ep-step-arrow"><ArrowRight size={24} /></div>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="ep-testimonials">
          <div className="container">
            <div className="ep-section-header">
              <h2>Trusted by India's Leading Companies</h2>
            </div>
            <div className="ep-testi-grid">
              {TESTIMONIALS.map(t => (
                <div key={t.name} className="ep-testi-card">
                  <div className="ep-testi-stars">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="ep-testi-quote">"{t.quote}"</p>
                  <div className="ep-testi-author">
                    <div className="ep-testi-avatar">{t.name[0]}</div>
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.role}, {t.company}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RPWD Compliance */}
        <section className="ep-compliance">
          <div className="container">
            <div className="ep-compliance-inner">
              <div className="ep-compliance-text">
                <span className="ep-eyebrow">Legal Compliance</span>
                <h2>Stay RPWD Act Compliant</h2>
                <p>The Rights of Persons with Disabilities Act, 2016 mandates:</p>
                <ul>
                  <li><CheckCircle size={16} /> <strong>3% reservation</strong> in government establishments for persons with benchmark disabilities</li>
                  <li><CheckCircle size={16} /> <strong>Equal opportunity policy</strong> for all registered organisations</li>
                  <li><CheckCircle size={16} /> <strong>Accessibility standards</strong> in workplace infrastructure and digital tools</li>
                </ul>
                <p>EnableWork provides downloadable hiring reports and documentation to support your compliance filings and CSR disclosures.</p>
                <Link to="/register?role=employer" className="ep-btn-primary" style={{ display: 'inline-flex', marginTop: '1rem' }}>
                  Get Started Free <ArrowRight size={18} />
                </Link>
              </div>
              <div className="ep-compliance-badges">
                <div className="ep-comp-badge"><Shield size={32} /><span>RPWD 2016 Compliant</span></div>
                <div className="ep-comp-badge"><BadgeCheck size={32} /><span>Govt. Verified Docs</span></div>
                <div className="ep-comp-badge"><TrendingUp size={32} /><span>CSR Reportable</span></div>
                <div className="ep-comp-badge"><Users size={32} /><span>Equal Opportunity</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="ep-cta-banner">
          <div className="container">
            <h2>Ready to Build an Inclusive Team?</h2>
            <p>Join 500+ companies already hiring through EnableWork. It's free to get started.</p>
            <Link to="/register?role=employer" className="ep-btn-white">
              Create Employer Account <ArrowRight size={18} />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};
