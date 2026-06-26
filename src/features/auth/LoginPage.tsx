import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from './AuthContext';
import '../../styles/auth.css';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { signIn, user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (user) {
    const redirectMap: Record<string, string> = { seeker: '/dashboard', employer: '/employer/dashboard', admin: '/admin/dashboard' };
    navigate(redirectMap[user.role] || '/');
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await signIn(email, password);
    setLoading(false);

    if (error) {
      setError('Invalid email or password. Please try again.');
      return;
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-brand-panel">
        <div className="auth-brand-content">
          <Link to="/" className="auth-logo">
            <span className="logo-icon" aria-hidden="true">⚡</span>
            <span>EnableWork</span>
          </Link>
          <h2>Your career, without barriers.</h2>
          <p>
            Join thousands of professionals with disabilities finding meaningful
            employment at inclusive, accessible workplaces.
          </p>
          <div className="auth-stats">
            <div className="stat-item">
              <strong>8,500+</strong>
              <span>Verified Job Seekers</span>
            </div>
            <div className="stat-item">
              <strong>1,200+</strong>
              <span>Inclusive Employers</span>
            </div>
            <div className="stat-item">
              <strong>3,800+</strong>
              <span>Active Openings</span>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-container">
          <div className="auth-form-header">
            <h1>Sign In</h1>
            <p>Welcome back. Let's find your next opportunity.</p>
          </div>

          {error && (
            <div className="form-alert form-alert--error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <div className="input-wrapper">
                <Mail size={18} className="input-icon" aria-hidden="true" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  aria-required="true"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">
                Password
                <Link to="/forgot-password" className="label-link">Forgot password?</Link>
              </label>
              <div className="input-wrapper">
                <Lock size={18} className="input-icon" aria-hidden="true" />
                <input
                  id="password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  aria-required="true"
                />
                <button
                  type="button"
                  className="input-toggle"
                  onClick={() => setShowPass(!showPass)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={loading}
              aria-busy={loading}
            >
              {loading ? 'Signing in…' : 'Sign In'}
              {!loading && <ArrowRight size={18} aria-hidden="true" />}
            </button>
          </form>

          <div className="auth-divider">
            <span>Demo Accounts</span>
          </div>

          <div className="demo-accounts">
            <button
              type="button"
              className="demo-btn"
              onClick={() => { setEmail('seeker@demo.com'); setPassword('demo1234'); }}
            >
              👤 Try as Job Seeker
            </button>
            <button
              type="button"
              className="demo-btn"
              onClick={() => { setEmail('employer@demo.com'); setPassword('demo1234'); }}
            >
              🏢 Try as Employer
            </button>
            <button
              type="button"
              className="demo-btn"
              onClick={() => { setEmail('admin@demo.com'); setPassword('demo1234'); }}
            >
              🛡️ Try as Admin
            </button>
          </div>

          <p className="auth-footer-text">
            Don't have an account?{' '}
            <Link to="/register">Create one — it's free</Link>
          </p>
        </div>
      </div>
    </div>
  );
};
