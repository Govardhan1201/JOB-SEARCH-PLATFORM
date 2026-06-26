import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Briefcase, FileText, CheckCircle, Save } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';
import { DISABILITY_CATEGORIES, INDIA_STATES } from '../../../lib/constants';
import './SeekerProfilePage.css';

export const SeekerProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSuccessMsg('Profile updated successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
    }, 1000);
  };

  return (
    <div className="profile-page fade-in">
      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Manage your personal information, skills, and accessibility needs.</p>
      </div>

      {successMsg && (
        <div className="form-alert form-alert--success" style={{ marginBottom: 'var(--space-6)' }}>
          <CheckCircle size={18} />
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSave} className="profile-card">
        {/* Personal Details */}
        <section className="profile-section">
          <div className="section-header">
            <h2><User size={20} /> Personal Details</h2>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" defaultValue={user?.full_name} required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" defaultValue={user?.email} required disabled style={{ opacity: 0.7 }} />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" defaultValue="+91 9876543210" />
            </div>
            <div className="form-group">
              <label>State / Location</label>
              <select defaultValue="Maharashtra">
                <option value="">Select State</option>
                {INDIA_STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </section>

        {/* Disability & Accessibility */}
        <section className="profile-section">
          <div className="section-header">
            <h2><CheckCircle size={20} /> Disability & Accessibility</h2>
          </div>
          <div className="form-grid">
            <div className="form-group full-width">
              <label>Primary Disability Category</label>
              <select defaultValue="locomotor">
                <option value="">Select Category</option>
                {DISABILITY_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </div>
            <div className="form-group full-width">
              <label>Specific Accommodations Required (Optional)</label>
              <textarea 
                rows={3} 
                placeholder="E.g., Screen reader compatibility, wheelchair accessible office, remote work..."
                defaultValue="Screen reader compatibility is required for my daily tasks. I prefer remote work but can commute to accessible offices."
              ></textarea>
            </div>
          </div>
        </section>

        {/* Professional Info */}
        <section className="profile-section">
          <div className="section-header">
            <h2><Briefcase size={20} /> Professional Details</h2>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Current Role / Headline</label>
              <input type="text" defaultValue="Software Engineer" />
            </div>
            <div className="form-group">
              <label>Years of Experience</label>
              <select defaultValue="3">
                <option value="0">Fresher</option>
                <option value="1">1 Year</option>
                <option value="2">2 Years</option>
                <option value="3">3 Years</option>
                <option value="4">4 Years</option>
                <option value="5">5+ Years</option>
              </select>
            </div>
            <div className="form-group full-width">
              <label>Key Skills (Comma separated)</label>
              <input type="text" defaultValue="React, TypeScript, Accessibility, Node.js" />
            </div>
          </div>
        </section>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={isSaving}>
            <Save size={18} />
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};
