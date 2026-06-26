import React, { useState } from 'react';
import { Building2, Globe, Mail, Phone, MapPin, Save, CheckCircle } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import './EmployerDashboard.css';

export const CompanyProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSuccessMsg('Company profile updated successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
    }, 1000);
  };

  return (
    <div className="employer-dashboard fade-in">
      <header className="dashboard-header">
        <h1>Company Profile</h1>
        <p>Manage your organization's public details and accessibility statement.</p>
      </header>

      {successMsg && (
        <div className="form-alert form-alert--success" style={{ marginBottom: 'var(--space-6)' }}>
          <CheckCircle size={18} />
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSave} className="dashboard-card" style={{ maxWidth: '800px' }}>
        <div style={{ display: 'grid', gap: 'var(--space-6)' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 600 }}>Company Name</label>
              <input type="text" defaultValue={user?.full_name || 'Acme Corp'} required style={{ width: '100%', padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }} />
            </div>

            <div className="form-group">
              <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 600 }}>Website</label>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '0 var(--space-3)', background: 'var(--color-bg-secondary)' }}>
                <Globe size={16} className="text-muted" />
                <input type="url" defaultValue="https://www.example.com" style={{ width: '100%', padding: 'var(--space-2)', border: 'none', background: 'transparent', outline: 'none' }} />
              </div>
            </div>

            <div className="form-group">
              <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 600 }}>Industry</label>
              <select style={{ width: '100%', padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <option>Information Technology</option>
                <option>Banking & Finance</option>
                <option>Healthcare</option>
              </select>
            </div>
            
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 600 }}>Company Description</label>
              <textarea rows={4} defaultValue="We are a leading tech company committed to inclusive hiring." style={{ width: '100%', padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}></textarea>
            </div>

            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 600 }}>Accessibility & Inclusion Statement</label>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-2)' }}>This statement will be visible on all your job postings.</p>
              <textarea rows={4} defaultValue="We are an equal opportunity employer and welcome applications from candidates with all abilities. We provide reasonable accommodations upon request." style={{ width: '100%', padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}></textarea>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 'var(--space-6)', borderTop: '1px solid var(--color-border)' }}>
            <button type="submit" className="btn btn-primary" disabled={isSaving}>
              <Save size={18} />
              {isSaving ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
