import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Briefcase, Shield, CheckCircle } from 'lucide-react';
import { useAuth } from './AuthContext';
import type { UserRole } from '../../types';
import '../../styles/auth.css';

const ROLE_OPTIONS = [
  {
    value: 'seeker' as UserRole,
    icon: <User size={24} />,
    label: 'Job Seeker',
    description: 'I am looking for employment opportunities',
  },
  {
    value: 'employer' as UserRole,
    icon: <Briefcase size={24} />,
    label: 'Employer / Recruiter',
    description: 'I am hiring for my organisation',
  },
  {
    value: 'admin' as UserRole,
    icon: <Shield size={24} />,
    label: 'Administrator',
    description: 'Platform administration (invite only)',
  },
];

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const [step, setStep] = useState<1 | 2>(1);
  const [role, setRole] = useState<UserRole>('seeker');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setLoading(true);
    const { error } = await signUp(email, password, fullName, role);
    setLoading(false);

    if (error) {
      setError(error.message || 'Registration failed. Please try again.');
      return;
    }

    setSuccess(true);
    setTimeout(() => {
      const redirectMap = {
        seeker: '/onboarding/seeker',
        employer: '/onboarding/employer',
        admin: '/admin/dashboard',
      };
      navigate(redirectMap[role]);
    }, 2000);
  };

  if (success) {
    return (
      <div className="auth-page auth-page--centered">
        <div className="auth-success">
          <CheckCircle size={64} color="var(--color-success)" />
          <h2>Account Created!</h2>
          <p>Welcome to EnableWork. Let's set up your profile…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-brand-panel">
        <div className="auth-brand-content">
          <Link to="/" className="auth-logo">
            <span className="logo-icon" aria-hidden="true">⚡</span>
            <span>EnableWork</span>
          </Link>
          <h2>Inclusive hiring starts here.</h2>
          <p>
            EnableWork is India's most trusted platform connecting
            persons with disabilities to accessible, meaningful jobs
            at verified, inclusive employers.
          </p>
          <ul className="auth-features">
            <li>✓ Government-issued certificate verification</li>
            <li>✓ Disability-smart job matching</li>
            <li>✓ Accessible onboarding flow</li>
            <li>✓ Profile privacy controls</li>
          </ul>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-container">
          <div className="auth-form-header">
            <h1>Create Account</h1>
            <p>
              {step === 1
                ? 'First, tell us who you are.'
                : 'Set up your credentials.'}
            </p>
          </div>

          {/* Step indicator */}
          <div className="step-indicator" aria-label="Registration steps">
            <div className={`step-dot ${step >= 1 ? 'active' : ''}`} aria-label="Step 1: Role selection" />
            <div className="step-line" />
            <div className={`step-dot ${step >= 2 ? 'active' : ''}`} aria-label="Step 2: Account details" />
          </div>

          {error && (
            <div className="form-alert form-alert--error" role="alert">
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="role-selector" role="radiogroup" aria-label="Select your role">
              {ROLE_OPTIONS.map(option => (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={role === option.value}
                  className={`role-card ${role === option.value ? 'role-card--selected' : ''}`}
                  onClick={() => setRole(option.value)}
                >
                  <span className="role-icon" aria-hidden="true">{option.icon}</span>
                  <span className="role-label">{option.label}</span>
                  <span className="role-desc">{option.description}</span>
                  {role === option.value && (
                    <CheckCircle size={20} className="role-check" aria-hidden="true" />
                  )}
                </button>
              ))}
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setStep(2)}
              >
                Continue as {ROLE_OPTIONS.find(r => r.value === role)?.label}
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleRegister} className="auth-form" noValidate>
              <div className="form-group">
                <label htmlFor="full_name">Full Name</label>
                <div className="input-wrapper">
                  <User size={18} className="input-icon" aria-hidden="true" />
                  <input
                    id="full_name"
                    type="text"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="Your full name"
                    required
                    autoComplete="name"
                    aria-required="true"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="reg_email">Email address</label>
                <div className="input-wrapper">
                  <Mail size={18} className="input-icon" aria-hidden="true" />
                  <input
                    id="reg_email"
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
                <label htmlFor="reg_password">Password</label>
                <div className="input-wrapper">
                  <Lock size={18} className="input-icon" aria-hidden="true" />
                  <input
                    id="reg_password"
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    required
                    autoComplete="new-password"
                    aria-required="true"
                    aria-describedby="password-hint"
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
                <span id="password-hint" className="form-hint">At least 8 characters</span>
              </div>

              <div className="form-group">
                <label htmlFor="confirm_password">Confirm Password</label>
                <div className="input-wrapper">
                  <Lock size={18} className="input-icon" aria-hidden="true" />
                  <input
                    id="confirm_password"
                    type={showPass ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Repeat your password"
                    required
                    autoComplete="new-password"
                    aria-required="true"
                  />
                </div>
              </div>

              <div className="form-row">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setStep(1)}
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                  aria-busy={loading}
                >
                  {loading ? 'Creating account…' : 'Create Account'}
                </button>
              </div>
            </form>
          )}

          <p className="auth-footer-text">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};
