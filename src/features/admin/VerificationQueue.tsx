import React, { useState } from 'react';
import { Shield, FileText, CheckCircle, XCircle, Mail, Calendar, Eye, AlertTriangle } from 'lucide-react';
import './VerificationQueue.css';

const TABS = ['Pending', 'Verified', 'Rejected'];

const DEMO_QUEUE = [
  { id: '1', name: 'Ravi Kumar', email: 'ravi@example.com', submitted_on: 'Oct 26, 2023', docType: 'State Disability Certificate', status: 'Pending', udid: 'MH123456789' },
  { id: '2', name: 'Sneha Patel', email: 'sneha@example.com', submitted_on: 'Oct 25, 2023', docType: 'UDID Card', status: 'Pending', udid: 'GJ987654321' },
  { id: '3', name: 'Amit Singh', email: 'amit@example.com', submitted_on: 'Oct 24, 2023', docType: 'Medical Board Certificate', status: 'Verified', udid: null },
];

export const VerificationQueue: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Pending');
  const [queue, setQueue] = useState(DEMO_QUEUE);

  const filtered = queue.filter(q => q.status === activeTab);

  const handleAction = (id: string, newStatus: string) => {
    setQueue(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
  };

  return (
    <div className="verification-queue fade-in">
      <header className="dashboard-header">
        <h1>Certificate Verification</h1>
        <p>Review and verify disability certificates uploaded by job seekers.</p>
      </header>

      <div className="dashboard-tabs" style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-6)' }}>
        {TABS.map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`btn ${activeTab === tab ? 'btn-primary' : ''}`}
            style={activeTab !== tab ? { background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' } : {}}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
        {filtered.map(item => (
          <div key={item.id} className="queue-card">
            <div className="queue-card-header">
              <div className="queue-user">
                <h3>{item.name}</h3>
                <div className="queue-user-meta">
                  <span><Mail size={14} /> {item.email}</span>
                  <span><Calendar size={14} /> Submitted: {item.submitted_on}</span>
                </div>
              </div>
              <span className={`status-badge ${item.status === 'Verified' ? 'success' : item.status === 'Rejected' ? 'error' : 'warning'}`} style={{
                background: item.status === 'Verified' ? 'var(--color-success-surface)' : item.status === 'Rejected' ? 'var(--color-danger-surface)' : 'var(--color-warning-surface)',
                color: item.status === 'Verified' ? 'var(--color-success)' : item.status === 'Rejected' ? 'var(--color-danger)' : 'var(--color-warning)'
              }}>
                {item.status}
              </span>
            </div>
            
            <div className="queue-doc-details">
              <p><strong>Document Type:</strong> {item.docType}</p>
              {item.udid && <p><strong>UDID Number:</strong> {item.udid}</p>}
              <a href="#" className="doc-link" onClick={e => e.preventDefault()}>
                <FileText size={16} /> View Uploaded Document (PDF)
              </a>
            </div>

            {item.status === 'Pending' && (
              <div className="queue-actions">
                <button 
                  className="btn" 
                  style={{ background: 'var(--color-danger-surface)', color: 'var(--color-danger)' }}
                  onClick={() => handleAction(item.id, 'Rejected')}
                >
                  <XCircle size={18} /> Reject
                </button>
                <button 
                  className="btn" 
                  style={{ background: 'var(--color-warning-surface)', color: 'var(--color-warning)' }}
                  onClick={() => alert('Info request feature')}
                >
                  <AlertTriangle size={18} /> Request Info
                </button>
                <button 
                  className="btn btn-primary" 
                  style={{ background: 'var(--color-success)', borderColor: 'var(--color-success)' }}
                  onClick={() => handleAction(item.id, 'Verified')}
                >
                  <CheckCircle size={18} /> Approve & Verify
                </button>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="empty-state">
            <Shield size={48} className="empty-state__icon" style={{ color: 'var(--color-neutral-300)' }} />
            <h2>No {activeTab.toLowerCase()} certificates</h2>
            <p>You're all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
};
