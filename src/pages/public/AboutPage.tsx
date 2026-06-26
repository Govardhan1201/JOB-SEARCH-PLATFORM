import React from 'react';
import { Mail, Phone, MapPin, Heart, Eye, ShieldCheck, TrendingUp } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import './AboutPage.css';

const VALUES = [
  { icon: <Heart size={28} />, title: 'Dignity First', desc: 'We design every feature with respect and dignity at the core — no patronising language, no charity framing.' },
  { icon: <Eye size={28} />, title: 'Radical Accessibility', desc: 'Every screen, button, and form is built to WCAG 2.1 AA standards. Accessibility is not an afterthought.' },
  { icon: <ShieldCheck size={28} />, title: 'Full Transparency', desc: 'Candidates control their data. Employers see only what is relevant. No data sold. No dark patterns.' },
  { icon: <TrendingUp size={28} />, title: 'Measurable Impact', desc: 'We track real outcomes — employment rates, salary growth, retention — and publish them annually.' },
];

const TEAM = [
  { name: 'Arjun Sharma', role: 'Co-Founder & CEO', bio: 'Former disability policy advisor to the Ministry of Social Justice. 12 years in inclusive employment advocacy.', color: '#0f52ba' },
  { name: 'Meera Iyer', role: 'Co-Founder & CTO', bio: 'Accessibility engineer with experience at Google and Microsoft. NVDA contributor and WCAG working group member.', color: '#0a7c52' },
  { name: 'Suresh Patel', role: 'Head of Partnerships', bio: 'Built disability hiring programs at NASSCOM and TCS. Works directly with government and NGO partners.', color: '#7c3aed' },
  { name: 'Divya Nair', role: 'Head of Community', bio: 'Person with disability herself, disability rights lawyer, and passionate community builder across 12 Indian states.', color: '#b45309' },
];

const STATS = [
  { value: '10,000+', label: 'Seekers Registered' },
  { value: '500+', label: 'Companies Hiring' },
  { value: '8,500+', label: 'Applications Submitted' },
  { value: '94%', label: 'User Satisfaction' },
];

const PARTNERS = [
  'Ministry of Social Justice & Empowerment',
  'NCPEDP',
  'National Trust India',
  'NHFDC',
  'Disability Rights India',
  'AICB',
];

export const AboutPage: React.FC = () => {
  return (
    <div className="about-page">
      <Header />
      <main id="main-content">

        {/* Hero */}
        <section className="ap-hero">
          <div className="container">
            <h1>About EnableWork</h1>
            <p>"We believe every person, regardless of ability, deserves meaningful, dignified work."</p>
          </div>
        </section>

        {/* Mission */}
        <section className="ap-mission">
          <div className="container">
            <div className="ap-mission-inner">
              <div className="ap-quote-mark">"</div>
              <div className="ap-mission-text">
                <h2>Our Mission</h2>
                <p className="ap-mission-statement">
                  To eliminate employment barriers for persons with disabilities in India by connecting verified talent with inclusive employers — transparently, accessibly, and at scale.
                </p>
                <p>
                  EnableWork was founded in 2022 by a team of disability rights advocates, accessibility engineers, and HR professionals who had witnessed firsthand how talented, skilled individuals with disabilities were being passed over not for lack of ability, but because job boards weren't designed for them, employers didn't know how to reach them, and the entire ecosystem was opaque.
                </p>
                <p>
                  We built EnableWork to fix that — from the ground up. Our platform requires employers to publish accessibility details for every role. Every candidate receives a government-verified disability badge. And every interface element is designed to work with assistive technology, out of the box, no workarounds required.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="ap-values">
          <div className="container">
            <h2 className="ap-section-title">Our Values</h2>
            <div className="ap-values-grid">
              {VALUES.map(v => (
                <div key={v.title} className="ap-value-card">
                  <div className="ap-value-icon">{v.icon}</div>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="ap-impact">
          <div className="container">
            <h2 className="ap-section-title" style={{ color: 'white', marginBottom: 'var(--space-10)' }}>Our Impact</h2>
            <div className="ap-stats-row">
              {STATS.map(s => (
                <div key={s.label} className="ap-impact-stat">
                  <span className="ap-impact-value">{s.value}</span>
                  <span className="ap-impact-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="ap-team">
          <div className="container">
            <h2 className="ap-section-title">Meet the Team</h2>
            <p className="ap-section-sub">People who believe deeply that inclusion is not charity — it is justice.</p>
            <div className="ap-team-grid">
              {TEAM.map(member => (
                <div key={member.name} className="ap-team-card">
                  <div className="ap-team-avatar" style={{ background: member.color }}>
                    {member.name[0]}
                  </div>
                  <h3>{member.name}</h3>
                  <span className="ap-team-role">{member.role}</span>
                  <p>{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partners */}
        <section className="ap-partners">
          <div className="container">
            <h2 className="ap-section-title">Trusted Partners</h2>
            <p className="ap-section-sub">Working alongside government bodies and civil society organisations to drive systemic change.</p>
            <div className="ap-partners-row">
              {PARTNERS.map(p => (
                <div key={p} className="ap-partner-pill">{p}</div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="ap-contact">
          <div className="container">
            <h2 className="ap-section-title">Get in Touch</h2>
            <div className="ap-contact-grid">
              <div className="ap-contact-card">
                <div className="ap-contact-icon"><Mail size={24} /></div>
                <h3>Job Seeker Support</h3>
                <p>Questions about your profile, verification, or applications.</p>
                <a href="mailto:seekers@enablework.in">seekers@enablework.in</a>
              </div>
              <div className="ap-contact-card">
                <div className="ap-contact-icon"><Phone size={24} /></div>
                <h3>Employer Partnerships</h3>
                <p>Hiring inquiries, enterprise plans, and compliance assistance.</p>
                <a href="mailto:employers@enablework.in">employers@enablework.in</a>
              </div>
              <div className="ap-contact-card">
                <div className="ap-contact-icon"><MapPin size={24} /></div>
                <h3>Media & Press</h3>
                <p>Press kit, interviews, and partnership announcements.</p>
                <a href="mailto:media@enablework.in">media@enablework.in</a>
              </div>
            </div>
            <div className="ap-address">
              <MapPin size={16} /> EnableWork Technologies Pvt. Ltd., 4th Floor, Manyata Tech Park, Bengaluru, Karnataka 560045
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};
