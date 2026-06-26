import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  UserPlus, Upload, FileText, Search, Send, BarChart2,
  Building2, ClipboardList, Users, GitMerge,
  Monitor, Eye, CheckSquare, Globe, Handshake, Lock,
  ChevronDown, ArrowRight
} from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import './HowItWorksPage.css';

const SEEKER_STEPS = [
  { icon: <UserPlus size={32} />, num: 1, title: 'Create Your Profile', desc: 'Sign up in seconds. Fill in your personal details, location, disability category, and work preferences.' },
  { icon: <Upload size={32} />, num: 2, title: 'Upload Disability Certificate', desc: 'Upload your government-issued disability certificate for our admin team to verify. Get the trusted Verified badge.' },
  { icon: <FileText size={32} />, num: 3, title: 'Build Your Resume', desc: 'Use our accessible resume builder to highlight your skills, education, and work experience professionally.' },
  { icon: <Search size={32} />, num: 4, title: 'Browse & Filter Jobs', desc: 'Filter by work mode, disability category, accommodations offered, location, and salary range to find your perfect match.' },
  { icon: <Send size={32} />, num: 5, title: 'Apply with One Click', desc: 'Submit your application with a cover note and resume. Our match score helps employers find you faster.' },
  { icon: <BarChart2 size={32} />, num: 6, title: 'Track Your Applications', desc: 'Follow your application pipeline in real-time — from Under Review to Shortlisted, Interview, and beyond.' },
];

const EMPLOYER_STEPS = [
  { icon: <Building2 size={32} />, num: 1, title: 'Register Your Company', desc: 'Create an employer account, add your company details, and write your accessibility & inclusion statement.' },
  { icon: <ClipboardList size={32} />, num: 2, title: 'Post Accessible Jobs', desc: 'Our job form requires accessibility details — accommodations, physical access, digital tools compatibility — ensuring transparency.' },
  { icon: <Users size={32} />, num: 3, title: 'Review Verified Candidates', desc: 'Browse applicants with disability certificates already verified. See match scores, skills, and accessibility needs at a glance.' },
  { icon: <GitMerge size={32} />, num: 4, title: 'Manage Your Pipeline', desc: 'Move candidates through stages — Under Review, Shortlisted, Interview, Selected — all in one intuitive dashboard.' },
];

const FEATURES = [
  { icon: <Eye size={24} />, title: 'Accessibility-First Design', desc: 'Every interface element meets WCAG 2.1 AA standards for keyboard and screen reader use.' },
  { icon: <Monitor size={24} />, title: 'Screen Reader Compatible', desc: 'Full ARIA labelling, semantic HTML, and tested with NVDA and VoiceOver.' },
  { icon: <CheckSquare size={24} />, title: 'WCAG 2.1 AA Compliant', desc: 'Audited and certified for colour contrast, focus management, and alternative text.' },
  { icon: <Globe size={24} />, title: 'Multilingual Support', desc: 'Platform available in Hindi and English, with regional language support planned.' },
  { icon: <Handshake size={24} />, title: 'Government Partnership', desc: 'Recognised by Ministry of Social Justice and Empowerment as a disability employment platform.' },
  { icon: <Lock size={24} />, title: 'End-to-End Encryption', desc: 'All disability certificates and personal data are encrypted at rest and in transit.' },
];

const FAQS = [
  { q: 'Is EnableWork free for job seekers?', a: 'Yes, EnableWork is completely free for job seekers. Creating a profile, uploading your certificate, building your resume, and applying for jobs costs nothing.' },
  { q: 'What documents are accepted for disability verification?', a: 'We accept State-issued Disability Certificates, UDID (Unique Disability ID) Cards, and Medical Board Certificates. The verification is done by our trained admin team within 48 working hours.' },
  { q: 'Can employers see my disability details?', a: 'Employers only see that you are "Verified" — your specific disability category and certificate details are kept private. You control what you share in your profile.' },
  { q: 'How does the job matching system work?', a: 'Our matching engine compares your skills, experience, location preference, and accessibility needs against job requirements and accommodation details to generate a match score.' },
  { q: 'Is the platform accessible for users with visual impairments?', a: 'Absolutely. The platform is fully screen reader compatible, keyboard navigable, and meets WCAG 2.1 AA standards. We test with NVDA, JAWS, and VoiceOver regularly.' },
];

export const HowItWorksPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'seeker' | 'employer'>('seeker');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="hiw-page">
      <Header />
      <main id="main-content">

        {/* Hero */}
        <section className="hiw-hero">
          <div className="container">
            <h1>How EnableWork Works</h1>
            <p>A platform built for accessibility, transparency, and real impact — designed around the needs of persons with disabilities and inclusive employers.</p>
          </div>
        </section>

        {/* Tab Switch */}
        <section className="hiw-steps-section">
          <div className="container">
            <div className="hiw-tab-switcher">
              <button
                className={`hiw-tab ${activeTab === 'seeker' ? 'active' : ''}`}
                onClick={() => setActiveTab('seeker')}
              >
                For Job Seekers
              </button>
              <button
                className={`hiw-tab ${activeTab === 'employer' ? 'active' : ''}`}
                onClick={() => setActiveTab('employer')}
              >
                For Employers
              </button>
            </div>

            {activeTab === 'seeker' && (
              <div className="hiw-steps-grid">
                {SEEKER_STEPS.map((step) => (
                  <div key={step.num} className="hiw-step-card">
                    <div className="hiw-step-icon">{step.icon}</div>
                    <div className="hiw-step-num">Step {step.num}</div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'employer' && (
              <div className="hiw-steps-grid hiw-steps-grid--4">
                {EMPLOYER_STEPS.map((step) => (
                  <div key={step.num} className="hiw-step-card">
                    <div className="hiw-step-icon">{step.icon}</div>
                    <div className="hiw-step-num">Step {step.num}</div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="hiw-tab-cta">
              {activeTab === 'seeker' ? (
                <Link to="/register" className="hiw-cta-btn">
                  Create Your Profile Free <ArrowRight size={18} />
                </Link>
              ) : (
                <Link to="/register?role=employer" className="hiw-cta-btn">
                  Register as an Employer <ArrowRight size={18} />
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Platform Features */}
        <section className="hiw-features">
          <div className="container">
            <div className="hiw-section-header">
              <h2>Platform Highlights</h2>
              <p>Built from the ground up with accessibility and trust as core principles.</p>
            </div>
            <div className="hiw-features-grid">
              {FEATURES.map(f => (
                <div key={f.title} className="hiw-feature-card">
                  <div className="hiw-feature-icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="hiw-faq">
          <div className="container">
            <div className="hiw-section-header">
              <h2>Frequently Asked Questions</h2>
            </div>
            <div className="hiw-faq-list">
              {FAQS.map((faq, i) => (
                <div key={i} className={`hiw-faq-item ${openFaq === i ? 'open' : ''}`}>
                  <button
                    className="hiw-faq-q"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={20} className="hiw-faq-chevron" />
                  </button>
                  {openFaq === i && (
                    <div className="hiw-faq-a">{faq.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};
