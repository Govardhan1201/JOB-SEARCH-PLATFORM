import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronRight, ChevronLeft, CheckCircle, User, MapPin, Heart, Zap, GraduationCap, DollarSign
} from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';
import { supabase } from '../../../lib/supabase';
import { DISABILITY_CATEGORIES, ACCOMMODATION_TYPES, ASSISTIVE_TECHNOLOGIES, WORK_MODES, INDIA_STATES, COMMON_SKILLS, INDUSTRIES } from '../../../lib/constants';
import './OnboardingFlow.css';

type OnboardingData = {
  // Step 1 - Personal
  phone: string;
  dob: string;
  gender: string;
  // Step 2 - Location
  city: string;
  state: string;
  country: string;
  current_location: string;
  preferred_location: string;
  work_mode_pref: string;
  // Step 3 - Disability
  disability_category: string;
  disability_subcategory: string;
  disability_percentage: string;
  is_benchmark_disability: boolean;
  disability_public: boolean;
  // Step 4 - Accessibility
  accessibility_needs: string[];
  assistive_tech: string[];
  // Step 5 - Skills & Experience
  skills: string[];
  years_experience: string;
  industries: string[];
  preferred_roles: string;
  education_degree: string;
  education_institution: string;
  education_year: string;
  // Step 6 - Salary
  salary_min: string;
  salary_max: string;
  languages: string;
};

const STEPS = [
  { id: 1, label: 'Personal', icon: <User size={20} /> },
  { id: 2, label: 'Location', icon: <MapPin size={20} /> },
  { id: 3, label: 'Disability', icon: <Heart size={20} /> },
  { id: 4, label: 'Accessibility', icon: <Zap size={20} /> },
  { id: 5, label: 'Skills', icon: <GraduationCap size={20} /> },
  { id: 6, label: 'Preferences', icon: <DollarSign size={20} /> },
];

const INITIAL_DATA: OnboardingData = {
  phone: '', dob: '', gender: '',
  city: '', state: '', country: 'India', current_location: '', preferred_location: '', work_mode_pref: '',
  disability_category: '', disability_subcategory: '', disability_percentage: '', is_benchmark_disability: false, disability_public: false,
  accessibility_needs: [], assistive_tech: [],
  skills: [], years_experience: '', industries: [], preferred_roles: '',
  education_degree: '', education_institution: '', education_year: '',
  salary_min: '', salary_max: '', languages: '',
};

export const OnboardingFlow: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<OnboardingData>(INITIAL_DATA);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const updateData = (updates: Partial<OnboardingData>) => {
    setData(prev => ({ ...prev, ...updates }));
  };

  const toggleArray = (field: 'accessibility_needs' | 'assistive_tech' | 'skills' | 'industries', value: string) => {
    const arr = data[field] as string[];
    if (arr.includes(value)) {
      updateData({ [field]: arr.filter(v => v !== value) });
    } else {
      updateData({ [field]: [...arr, value] });
    }
  };

  const goNext = () => {
    if (currentStep < STEPS.length) setCurrentStep(s => s + 1);
  };

  const goBack = () => {
    if (currentStep > 1) setCurrentStep(s => s - 1);
  };

  const handleComplete = async () => {
    if (!user) return;
    setSaving(true);
    setError('');

    const { error } = await supabase.from('worker_profiles').upsert({
      user_id: user.id,
      phone: data.phone,
      dob: data.dob || null,
      gender: data.gender || null,
      city: data.city,
      state: data.state,
      country: data.country,
      current_location: data.current_location,
      preferred_location: data.preferred_location,
      work_mode_pref: data.work_mode_pref || null,
      disability_category: data.disability_category || null,
      disability_subcategory: data.disability_subcategory || null,
      disability_percentage: data.disability_percentage ? Number(data.disability_percentage) : null,
      is_benchmark_disability: data.is_benchmark_disability,
      disability_public: data.disability_public,
      accessibility_needs: data.accessibility_needs,
      assistive_tech: data.assistive_tech,
      skills: data.skills,
      years_experience: data.years_experience ? Number(data.years_experience) : null,
      industries: data.industries,
      preferred_roles: data.preferred_roles ? [data.preferred_roles] : [],
      salary_min: data.salary_min ? Number(data.salary_min) : null,
      salary_max: data.salary_max ? Number(data.salary_max) : null,
      languages: data.languages ? data.languages.split(',').map(l => l.trim()) : [],
      verification_status: 'not_submitted',
    });

    setSaving(false);
    if (error) {
      setError('Failed to save profile. Please try again.');
      return;
    }

    await refreshUser();
    navigate('/dashboard');
  };

  const progress = (currentStep / STEPS.length) * 100;

  return (
    <div className="onboarding-page">
      <div className="onboarding-header">
        <Link to="/" className="onboarding-logo" aria-label="EnableWork — Home">
          <span aria-hidden="true">⚡</span>
          <span>EnableWork</span>
        </Link>
        <div className="onboarding-progress-header">
          <span className="progress-label">Step {currentStep} of {STEPS.length}</span>
          <div className="progress-track" role="progressbar" aria-valuenow={currentStep} aria-valuemin={1} aria-valuemax={STEPS.length}>
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <Link to="/dashboard" className="onboarding-skip">Skip for now</Link>
      </div>

      <div className="onboarding-container">
        {/* Step Nav */}
        <div className="step-nav" aria-label="Onboarding steps">
          {STEPS.map(step => (
            <button
              key={step.id}
              type="button"
              className={`step-nav-item ${currentStep === step.id ? 'active' : ''} ${currentStep > step.id ? 'done' : ''}`}
              onClick={() => currentStep > step.id && setCurrentStep(step.id)}
              aria-current={currentStep === step.id ? 'step' : undefined}
              aria-label={`Step ${step.id}: ${step.label}${currentStep > step.id ? ' (completed)' : ''}`}
            >
              <div className="step-nav-icon">
                {currentStep > step.id ? <CheckCircle size={20} /> : step.icon}
              </div>
              <span className="step-nav-label">{step.label}</span>
            </button>
          ))}
        </div>

        {/* Step Content */}
        <div className="step-content">
          {error && (
            <div className="form-alert form-alert--error" role="alert">{error}</div>
          )}

          {/* Step 1: Personal Info */}
          {currentStep === 1 && (
            <div className="step-form animate-fade-in">
              <h1>Personal Information</h1>
              <p>Let's start with some basic details. All information is kept private by default.</p>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input id="phone" type="tel" value={data.phone}
                    onChange={e => updateData({ phone: e.target.value })}
                    placeholder="+91 98765 43210" autoComplete="tel" />
                </div>
                <div className="form-group">
                  <label htmlFor="dob">Date of Birth <span className="optional">(optional)</span></label>
                  <input id="dob" type="date" value={data.dob}
                    onChange={e => updateData({ dob: e.target.value })} />
                </div>
                <div className="form-group">
                  <label htmlFor="gender">Gender <span className="optional">(optional)</span></label>
                  <select id="gender" value={data.gender} onChange={e => updateData({ gender: e.target.value })}>
                    <option value="">Prefer not to say</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="non_binary">Non-binary</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {currentStep === 2 && (
            <div className="step-form animate-fade-in">
              <h1>Location & Work Preferences</h1>
              <p>Help employers understand where you are and how you prefer to work.</p>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <input id="city" type="text" value={data.city}
                    onChange={e => updateData({ city: e.target.value })}
                    placeholder="e.g. Mumbai" />
                </div>
                <div className="form-group">
                  <label htmlFor="state">State</label>
                  <select id="state" value={data.state} onChange={e => updateData({ state: e.target.value })}>
                    <option value="">Select state</option>
                    {INDIA_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="current_location">Current Full Location</label>
                  <input id="current_location" type="text" value={data.current_location}
                    onChange={e => updateData({ current_location: e.target.value })}
                    placeholder="e.g. Andheri, Mumbai" />
                </div>
                <div className="form-group">
                  <label htmlFor="preferred_location">Preferred Work Location</label>
                  <input id="preferred_location" type="text" value={data.preferred_location}
                    onChange={e => updateData({ preferred_location: e.target.value })}
                    placeholder="e.g. Mumbai, Pune or Remote" />
                </div>
              </div>

              <div className="form-group">
                <label>Work Mode Preference</label>
                <div className="option-cards">
                  {WORK_MODES.map(mode => (
                    <button
                      key={mode.value}
                      type="button"
                      className={`option-card ${data.work_mode_pref === mode.value ? 'selected' : ''}`}
                      onClick={() => updateData({ work_mode_pref: mode.value })}
                      aria-pressed={data.work_mode_pref === mode.value}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Disability */}
          {currentStep === 3 && (
            <div className="step-form animate-fade-in">
              <h1>Disability Information</h1>
              <p>
                This information helps us match you to jobs with the right accessibility support.
                You control whether employers see this.
              </p>

              <div className="disability-privacy-notice">
                <span>🔒</span>
                <span>This information is used for smart matching. Employers only see it if you allow it.</span>
              </div>

              <div className="form-group">
                <label>Disability Category</label>
                <div className="disability-grid">
                  {DISABILITY_CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`disability-card ${data.disability_category === cat.id ? 'selected' : ''}`}
                      onClick={() => updateData({ disability_category: cat.id })}
                      aria-pressed={data.disability_category === cat.id}
                    >
                      <span className="dis-icon" aria-hidden="true">{cat.icon}</span>
                      <span className="dis-label">{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {data.disability_category && (
                <div className="form-group">
                  <label htmlFor="subcategory">Specify further <span className="optional">(optional)</span></label>
                  <input id="subcategory" type="text" value={data.disability_subcategory}
                    onChange={e => updateData({ disability_subcategory: e.target.value })}
                    placeholder="e.g. Low vision, Autism Spectrum, etc." />
                </div>
              )}

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="dis_percent">Disability Percentage <span className="optional">(if applicable)</span></label>
                  <input id="dis_percent" type="number" min="0" max="100" value={data.disability_percentage}
                    onChange={e => updateData({ disability_percentage: e.target.value })}
                    placeholder="e.g. 40" />
                </div>
              </div>

              <div className="form-group">
                <label className="checkbox-label">
                  <input type="checkbox" checked={data.is_benchmark_disability}
                    onChange={e => updateData({ is_benchmark_disability: e.target.checked })} />
                  <span>
                    <strong>Benchmark Disability</strong>
                    <small>As defined under the RPWD Act 2016 (≥40% disability)</small>
                  </span>
                </label>
              </div>

              <div className="form-group">
                <label>Disability Visibility to Employers</label>
                <div className="option-cards">
                  <button
                    type="button"
                    className={`option-card ${!data.disability_public ? 'selected' : ''}`}
                    onClick={() => updateData({ disability_public: false })}
                    aria-pressed={!data.disability_public}
                  >
                    🔒 Keep Private (matching only)
                  </button>
                  <button
                    type="button"
                    className={`option-card ${data.disability_public ? 'selected' : ''}`}
                    onClick={() => updateData({ disability_public: true })}
                    aria-pressed={data.disability_public}
                  >
                    👁️ Share with Employers
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Accessibility Needs */}
          {currentStep === 4 && (
            <div className="step-form animate-fade-in">
              <h1>Accessibility & Accommodation Needs</h1>
              <p>Select the types of workplace support that are important to you. This drives our job matching.</p>

              <div className="form-group">
                <label>Accommodations You Need</label>
                <div className="checklist">
                  {ACCOMMODATION_TYPES.map(acc => (
                    <label key={acc.id} className="check-item">
                      <input
                        type="checkbox"
                        checked={data.accessibility_needs.includes(acc.id)}
                        onChange={() => toggleArray('accessibility_needs', acc.id)}
                      />
                      <span>{acc.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Assistive Technologies You Use <span className="optional">(select all that apply)</span></label>
                <div className="checklist">
                  {ASSISTIVE_TECHNOLOGIES.map(tech => (
                    <label key={tech} className="check-item">
                      <input
                        type="checkbox"
                        checked={data.assistive_tech.includes(tech)}
                        onChange={() => toggleArray('assistive_tech', tech)}
                      />
                      <span>{tech}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Skills & Experience */}
          {currentStep === 5 && (
            <div className="step-form animate-fade-in">
              <h1>Skills, Education & Experience</h1>
              <p>Help employers understand your professional background.</p>

              <div className="form-group">
                <label>Skills <span className="optional">(select or type your own)</span></label>
                <div className="skills-cloud">
                  {COMMON_SKILLS.map(skill => (
                    <button
                      key={skill}
                      type="button"
                      className={`skill-pill ${data.skills.includes(skill) ? 'selected' : ''}`}
                      onClick={() => toggleArray('skills', skill)}
                      aria-pressed={data.skills.includes(skill)}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="years_exp">Years of Experience</label>
                  <select id="years_exp" value={data.years_experience}
                    onChange={e => updateData({ years_experience: e.target.value })}>
                    <option value="">Select</option>
                    <option value="0">Fresher (0 years)</option>
                    <option value="1">1 year</option>
                    <option value="2">2 years</option>
                    <option value="3">3 years</option>
                    <option value="4">4 years</option>
                    <option value="5">5 years</option>
                    <option value="7">7+ years</option>
                    <option value="10">10+ years</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="edu_degree">Highest Education</label>
                  <select id="edu_degree" value={data.education_degree}
                    onChange={e => updateData({ education_degree: e.target.value })}>
                    <option value="">Select</option>
                    <option value="10th">10th Pass</option>
                    <option value="12th">12th Pass</option>
                    <option value="diploma">Diploma</option>
                    <option value="graduate">Graduate (B.A./B.Sc./B.Com etc.)</option>
                    <option value="btech">B.Tech / B.E.</option>
                    <option value="postgraduate">Post-Graduate</option>
                    <option value="phd">PhD / Doctorate</option>
                  </select>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="edu_inst">Institution Name</label>
                  <input id="edu_inst" type="text" value={data.education_institution}
                    onChange={e => updateData({ education_institution: e.target.value })}
                    placeholder="e.g. Delhi University" />
                </div>
                <div className="form-group">
                  <label htmlFor="edu_year">Year of Graduation</label>
                  <input id="edu_year" type="text" value={data.education_year}
                    onChange={e => updateData({ education_year: e.target.value })}
                    placeholder="e.g. 2022" />
                </div>
              </div>

              <div className="form-group">
                <label>Industries of Interest</label>
                <div className="checklist checklist--inline">
                  {INDUSTRIES.slice(0, 12).map(ind => (
                    <label key={ind} className="check-item">
                      <input
                        type="checkbox"
                        checked={data.industries.includes(ind)}
                        onChange={() => toggleArray('industries', ind)}
                      />
                      <span>{ind}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Salary & Preferences */}
          {currentStep === 6 && (
            <div className="step-form animate-fade-in">
              <h1>Salary & Other Preferences</h1>
              <p>Almost done! Tell us about your salary expectations and languages.</p>

              <div className="form-group">
                <label>Expected Annual Salary (₹ LPA)</label>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="sal_min">Minimum</label>
                    <input id="sal_min" type="number" value={data.salary_min}
                      onChange={e => updateData({ salary_min: e.target.value })}
                      placeholder="e.g. 300000" min="0" />
                    <span className="form-hint">₹ per annum</span>
                  </div>
                  <div className="form-group">
                    <label htmlFor="sal_max">Maximum</label>
                    <input id="sal_max" type="number" value={data.salary_max}
                      onChange={e => updateData({ salary_max: e.target.value })}
                      placeholder="e.g. 600000" min="0" />
                    <span className="form-hint">₹ per annum</span>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="languages">Languages Known</label>
                <input id="languages" type="text" value={data.languages}
                  onChange={e => updateData({ languages: e.target.value })}
                  placeholder="e.g. Hindi, English, Tamil (comma separated)" />
              </div>

              <div className="form-group">
                <label htmlFor="preferred_roles">Preferred Job Roles</label>
                <input id="preferred_roles" type="text" value={data.preferred_roles}
                  onChange={e => updateData({ preferred_roles: e.target.value })}
                  placeholder="e.g. Data Analyst, Content Writer, Software Engineer" />
              </div>

              <div className="completion-preview">
                <h3>🎉 You're almost done!</h3>
                <p>After completing your profile, you can:</p>
                <ul>
                  <li>✓ Upload your disability certificate for a verified badge</li>
                  <li>✓ Build and download your professional resume</li>
                  <li>✓ Get matched to {3800}+ accessible job listings</li>
                </ul>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="step-nav-buttons">
            {currentStep > 1 && (
              <button type="button" className="btn btn-secondary" onClick={goBack}>
                <ChevronLeft size={18} aria-hidden="true" />
                Back
              </button>
            )}
            {currentStep < STEPS.length ? (
              <button type="button" className="btn btn-primary" onClick={goNext}>
                Continue
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleComplete}
                disabled={saving}
                aria-busy={saving}
              >
                {saving ? 'Saving…' : 'Complete Profile & Explore Jobs'}
                {!saving && <CheckCircle size={18} aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
