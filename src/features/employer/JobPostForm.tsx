import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, Send, Building2, Briefcase, MapPin, AlignLeft, ShieldCheck } from 'lucide-react';
import { ACCOMMODATION_TYPES, EMPLOYMENT_TYPES, INDUSTRIES, INDIA_STATES, WORK_MODES } from '../../lib/constants';
import './JobPostForm.css';

const COMMON_SKILLS = ['React', 'Python', 'Customer Support', 'Data Entry', 'Accounting', 'SEO', 'Graphic Design', 'Java', 'Marketing'];

export const JobPostForm: React.FC = () => {
  const navigate = useNavigate();
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [accommodations, setAccommodations] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]);
  };

  const toggleAcc = (acc: string) => {
    setAccommodations(prev => prev.includes(acc) ? prev.filter(a => a !== acc) : [...prev, acc]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/employer/jobs');
    }, 1500);
  };

  return (
    <div className="job-post-form fade-in">
      <div className="job-post-header">
        <h1>Post a New Job</h1>
        <p>Create an inclusive job listing to reach thousands of verified candidates.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <section className="form-section">
          <h2><Briefcase size={20} /> Basic Information</h2>
          <div className="form-grid">
            <div className="form-group full-width">
              <label>Job Title</label>
              <input type="text" placeholder="e.g. Senior Frontend Developer" required />
            </div>
            <div className="form-group">
              <label>Employment Type</label>
              <select required>
                <option value="">Select Type</option>
                {EMPLOYMENT_TYPES.map(type => <option key={type.value} value={type.value}>{type.label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Industry</label>
              <select required>
                <option value="">Select Industry</option>
                {INDUSTRIES.map(ind => <option key={ind} value={ind}>{ind}</option>)}
              </select>
            </div>
          </div>
        </section>

        <section className="form-section">
          <h2><MapPin size={20} /> Location & Compensation</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Work Mode</label>
              <select required>
                <option value="">Select Mode</option>
                {WORK_MODES.map(mode => <option key={mode.value} value={mode.value}>{mode.label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>State / Region</label>
              <select required>
                <option value="">Select State</option>
                {INDIA_STATES.map(state => <option key={state} value={state}>{state}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Minimum Salary (INR/Year)</label>
              <input type="number" placeholder="e.g. 500000" />
            </div>
            <div className="form-group">
              <label>Maximum Salary (INR/Year)</label>
              <input type="number" placeholder="e.g. 800000" />
            </div>
          </div>
        </section>

        <section className="form-section">
          <h2><AlignLeft size={20} /> Requirements & Description</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Minimum Experience (Years)</label>
              <input type="number" min="0" placeholder="0 for freshers" required />
            </div>
            <div className="form-group">
              <label>Number of Openings</label>
              <input type="number" min="1" defaultValue="1" required />
            </div>
            <div className="form-group full-width">
              <label>Key Skills Required</label>
              <div className="pill-selector">
                {COMMON_SKILLS.map(skill => (
                  <button 
                    type="button" 
                    key={skill}
                    className={`skill-pill ${selectedSkills.includes(skill) ? 'selected' : ''}`}
                    onClick={() => toggleSkill(skill)}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
            <div className="form-group full-width">
              <label>Job Description</label>
              <textarea rows={6} placeholder="Describe the role, responsibilities, and team culture..." required></textarea>
            </div>
          </div>
        </section>

        <section className="form-section" style={{ border: '2px solid var(--color-primary)' }}>
          <h2><ShieldCheck size={20} /> Accessibility & Inclusivity</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-4)', fontSize: 'var(--font-size-sm)' }}>
            These details help candidates with disabilities understand if the role and workplace are suitable for their needs.
          </p>
          <div className="form-grid">
            <div className="form-group full-width">
              <label>Is this job exclusively reserved for persons with disabilities?</label>
              <select defaultValue="no">
                <option value="yes">Yes, this is a reserved position</option>
                <option value="no">No, it is open to everyone but accessibility-friendly</option>
              </select>
            </div>
            
            <div className="form-group full-width">
              <label>Accommodations & Support Provided</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)' }}>
                {ACCOMMODATION_TYPES.map(acc => (
                  <label key={acc.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer', fontWeight: 400 }}>
                    <input 
                      type="checkbox" 
                      checked={accommodations.includes(acc.id)}
                      onChange={() => toggleAcc(acc.id)}
                    />
                    {acc.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group full-width">
              <label>Physical Accessibility Details</label>
              <textarea rows={2} placeholder="E.g., Office has ramps, accessible washrooms on every floor, wide doors."></textarea>
            </div>
            
            <div className="form-group full-width">
              <label>Digital Accessibility</label>
              <select>
                <option value="fully">All internal tools are screen-reader compatible</option>
                <option value="partially">Some tools may require visual usage</option>
                <option value="unknown">Not sure</option>
              </select>
            </div>
          </div>
        </section>

        <div className="action-bar">
          <button type="button" className="btn" style={{ border: '1px solid var(--color-border)' }}>
            <Save size={18} /> Save Draft
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            <Send size={18} /> {loading ? 'Publishing...' : 'Publish Job'}
          </button>
        </div>
      </form>
    </div>
  );
};
