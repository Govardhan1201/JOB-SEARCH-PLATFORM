import React, { useState } from 'react';
import { Shield, Upload, FileText, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';
import './VerificationPage.css';

export const VerificationPage: React.FC = () => {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [docType, setDocType] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'not_submitted' | 'pending' | 'verified' | 'rejected'>('not_submitted');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !docType) return;
    setSubmitting(true);
    // Simulate upload delay
    setTimeout(() => {
      setStatus('pending');
      setSubmitting(false);
    }, 1500);
  };

  return (
    <div className="verif-page animate-fade-in">
      <div className="verif-header">
        <h1>Disability Verification</h1>
        <p>Get a verified badge to build trust with inclusive employers.</p>
      </div>

      <div className="verif-grid">
        <div className="verif-main">
          {/* Status Banner */}
          {status === 'not_submitted' && (
            <div className="status-alert alert-warning">
              <AlertCircle size={24} />
              <div>
                <strong>Not Verified</strong>
                <p>Submit your government-issued disability certificate to get verified.</p>
              </div>
            </div>
          )}

          {status === 'pending' && (
            <div className="status-alert alert-info">
              <Shield size={24} />
              <div>
                <strong>Verification Pending</strong>
                <p>Your document is under review by our moderation team. This usually takes 24-48 hours.</p>
              </div>
            </div>
          )}

          {status === 'verified' && (
            <div className="status-alert alert-success">
              <CheckCircle size={24} />
              <div>
                <strong>Profile Verified</strong>
                <p>Your disability certificate has been verified. Employers can now see your verified badge.</p>
              </div>
            </div>
          )}

          {/* Upload Form */}
          {(status === 'not_submitted' || status === 'rejected') && (
            <div className="verif-card">
              <h2>Upload Certificate</h2>
              <form onSubmit={handleSubmit} className="verif-form">
                <div className="form-group">
                  <label htmlFor="docType">Document Type</label>
                  <select id="docType" value={docType} onChange={e => setDocType(e.target.value)} required>
                    <option value="">Select document type...</option>
                    <option value="udid">UDID Card (Unique Disability ID)</option>
                    <option value="state_cert">State Government Disability Certificate</option>
                    <option value="medical_board">Medical Board Certificate</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Upload Document (PDF, JPG, PNG)</label>
                  <div className={`file-drop-zone ${file ? 'has-file' : ''}`}>
                    <input type="file" id="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} required />
                    <label htmlFor="file" className="drop-zone-content">
                      {file ? (
                        <>
                          <FileText size={32} className="text-primary" />
                          <span className="file-name">{file.name}</span>
                          <span className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                          <span className="file-change">Click to change file</span>
                        </>
                      ) : (
                        <>
                          <Upload size={32} className="text-muted" />
                          <span className="drop-title">Click to upload or drag and drop</span>
                          <span className="drop-hint">Max file size: 5MB</span>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                <button type="submit" className="btn-submit" disabled={!file || !docType || submitting}>
                  {submitting ? 'Uploading...' : 'Submit for Verification'}
                </button>
              </form>
            </div>
          )}
        </div>

        <div className="verif-sidebar">
          <div className="info-card">
            <h3><Info size={18} /> Why verify?</h3>
            <ul className="info-list">
              <li><strong>Trust:</strong> Employers prioritize verified profiles for reserved jobs.</li>
              <li><strong>Visibility:</strong> Verified profiles get 3x more views.</li>
              <li><strong>Exclusive Jobs:</strong> Apply to jobs strictly reserved for persons with benchmark disabilities.</li>
            </ul>
          </div>
          <div className="privacy-note">
            <Shield size={16} />
            <p>Your documents are encrypted and securely stored. They are NEVER shared directly with employers. We only show them a verified badge.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
