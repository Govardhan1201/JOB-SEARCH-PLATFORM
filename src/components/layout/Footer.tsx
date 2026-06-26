import React from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" aria-label="EnableWork — Home">
              <span aria-hidden="true">⚡</span>
              <span>EnableWork</span>
            </Link>
            <p>
              India's inclusive hiring marketplace — connecting persons with disabilities
              to meaningful employment at accessible, verified workplaces.
            </p>
            <div className="footer-social">
              <a href="mailto:support@enablework.in" aria-label="Email EnableWork support" className="social-link">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3>For Job Seekers</h3>
            <ul>
              <li><Link to="/jobs">Browse Jobs</Link></li>
              <li><Link to="/register">Create Profile</Link></li>
              <li><Link to="/how-it-works">How It Works</Link></li>
              <li><Link to="/dashboard/resume">Resume Builder</Link></li>
              <li><Link to="/dashboard/verification">Certificate Verification</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>For Employers</h3>
            <ul>
              <li><Link to="/employers">Why EnableWork</Link></li>
              <li><Link to="/register">Post a Job</Link></li>
              <li><Link to="/employers#accessibility">Accessibility Guide</Link></li>
              <li><Link to="/contact">Enterprise Plans</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Company</h3>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/accessibility">Accessibility Commitment</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} EnableWork. Enabling opportunities for everyone.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Accessibility</a>
            <a href="/contact">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
