import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus, Trash2, Download, Eye, EyeOff, GripVertical,
  Briefcase, GraduationCap, Award, FolderOpen, Star, User
} from 'lucide-react';
import { Header } from '../../../components/layout/Header';
import { useAuth } from '../../auth/AuthContext';
import './ResumeBuilder.css';

type SectionType = 'experience' | 'education' | 'project' | 'certification' | 'achievement';

interface ResumeEntry {
  id: string;
  section: SectionType;
  title: string;
  org: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

const SECTION_CONFIG = {
  experience: { label: 'Work Experience', icon: <Briefcase size={18} />, color: '--color-primary' },
  education: { label: 'Education', icon: <GraduationCap size={18} />, color: '--color-success' },
  project: { label: 'Projects', icon: <FolderOpen size={18} />, color: '--color-info' },
  certification: { label: 'Certifications', icon: <Award size={18} />, color: '--color-warning' },
  achievement: { label: 'Achievements', icon: <Star size={18} />, color: '--color-danger' },
};

const createEntry = (section: SectionType): ResumeEntry => ({
  id: `${section}-${Date.now()}`,
  section,
  title: '',
  org: '',
  startDate: '',
  endDate: '',
  current: false,
  description: '',
});

const DEMO_ENTRIES: ResumeEntry[] = [
  {
    id: 'exp-1', section: 'experience',
    title: 'Data Analyst Intern', org: 'Tata Consultancy Services',
    startDate: '2023-06', endDate: '', current: true,
    description: 'Analyzed sales data using Python and Excel. Created Power BI dashboards for management reporting. Reduced manual reporting time by 40%.',
  },
  {
    id: 'edu-1', section: 'education',
    title: 'B.Sc. Computer Science', org: 'University of Mumbai',
    startDate: '2020-06', endDate: '2023-05', current: false,
    description: 'First Class with Distinction. Specialisation in Data Science.',
  },
];

export const ResumeBuilder: React.FC = () => {
  const { user } = useAuth();
  const [entries, setEntries] = useState<ResumeEntry[]>(DEMO_ENTRIES);
  const [previewMode, setPreviewMode] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionType | null>(null);
  const [resumeTitle, setResumeTitle] = useState('My Professional Resume');
  const [summary, setSummary] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const [exporting, setExporting] = useState(false);

  const addEntry = (section: SectionType) => {
    const newEntry = createEntry(section);
    setEntries(prev => [...prev, newEntry]);
  };

  const removeEntry = (id: string) => {
    setEntries(prev => prev.filter(e => e.id !== id));
  };

  const updateEntry = (id: string, updates: Partial<ResumeEntry>) => {
    setEntries(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  };

  const handleExportPDF = async () => {
    setExporting(true);
    // Dynamic import for jsPDF
    try {
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF({ unit: 'mm', format: 'a4' });
      let y = 20;

      // Header
      doc.setFontSize(22);
      doc.setFont('helvetica', 'bold');
      doc.text(user?.full_name || 'Resume', 20, y);
      y += 8;
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text(user?.email || '', 20, y);
      y += 10;

      // Summary
      if (summary) {
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('Professional Summary', 20, y);
        y += 6;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        const lines = doc.splitTextToSize(summary, 170);
        doc.text(lines, 20, y);
        y += lines.length * 5 + 8;
      }

      // Sections
      const sectionOrder: SectionType[] = ['experience', 'education', 'project', 'certification', 'achievement'];
      for (const section of sectionOrder) {
        const sectionEntries = entries.filter(e => e.section === section);
        if (!sectionEntries.length) continue;

        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text(SECTION_CONFIG[section].label, 20, y);
        doc.setDrawColor(15, 82, 186);
        doc.line(20, y + 2, 190, y + 2);
        y += 8;

        for (const entry of sectionEntries) {
          if (y > 270) { doc.addPage(); y = 20; }
          doc.setFontSize(11);
          doc.setFont('helvetica', 'bold');
          doc.text(entry.title, 20, y);
          if (entry.org) {
            doc.setFont('helvetica', 'italic');
            doc.text(entry.org, 80, y);
          }
          const dateStr = entry.current ? `${entry.startDate} – Present` : `${entry.startDate}${entry.endDate ? ` – ${entry.endDate}` : ''}`;
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9);
          doc.text(dateStr, 190, y, { align: 'right' });
          y += 5;
          if (entry.description) {
            doc.setFontSize(10);
            const lines = doc.splitTextToSize(entry.description, 170);
            doc.text(lines, 20, y);
            y += lines.length * 5 + 3;
          }
          y += 3;
        }
        y += 4;
      }

      doc.save(`${(user?.full_name || 'resume').replace(/\s+/g, '_')}_EnableWork.pdf`);
    } catch (err) {
      console.error('PDF export failed:', err);
    }
    setExporting(false);
  };

  const entriesBySection = (section: SectionType) => entries.filter(e => e.section === section);

  return (
    <div className="resume-page">
      <Header />

      <div className="resume-layout">
        {/* Left: Editor */}
        <div className="resume-editor">
          <div className="resume-editor-header">
            <div>
              <input
                className="resume-title-input"
                value={resumeTitle}
                onChange={e => setResumeTitle(e.target.value)}
                aria-label="Resume title"
              />
            </div>
            <div className="resume-editor-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setPreviewMode(!previewMode)}
                aria-pressed={previewMode}
              >
                {previewMode ? <EyeOff size={16} /> : <Eye size={16} />}
                {previewMode ? 'Edit' : 'Preview'}
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleExportPDF}
                disabled={exporting}
                aria-busy={exporting}
              >
                <Download size={16} />
                {exporting ? 'Exporting…' : 'Download PDF'}
              </button>
            </div>
          </div>

          {/* Profile Summary */}
          <div className="editor-section">
            <div className="section-header-row">
              <div className="section-title-badge">
                <User size={16} />
                <span>Professional Summary</span>
              </div>
            </div>
            <textarea
              value={summary}
              onChange={e => setSummary(e.target.value)}
              placeholder="Write a brief 2-3 sentence summary of your professional background, key skills, and career goals…"
              className="summary-textarea"
              rows={4}
              aria-label="Professional summary"
            />
          </div>

          {/* Sections */}
          {(Object.keys(SECTION_CONFIG) as SectionType[]).map(section => (
            <div key={section} className="editor-section">
              <div className="section-header-row">
                <div className="section-title-badge">
                  {SECTION_CONFIG[section].icon}
                  <span>{SECTION_CONFIG[section].label}</span>
                </div>
                <button
                  type="button"
                  className="btn-add-entry"
                  onClick={() => addEntry(section)}
                  aria-label={`Add ${SECTION_CONFIG[section].label} entry`}
                >
                  <Plus size={16} /> Add
                </button>
              </div>

              {entriesBySection(section).length === 0 && (
                <div className="empty-section-hint">
                  No entries yet. Click "Add" to add your {SECTION_CONFIG[section].label.toLowerCase()}.
                </div>
              )}

              {entriesBySection(section).map(entry => (
                <div key={entry.id} className="entry-card">
                  <div className="entry-drag" aria-hidden="true">
                    <GripVertical size={16} />
                  </div>
                  <div className="entry-fields">
                    <div className="entry-row">
                      <div className="form-group">
                        <label htmlFor={`title-${entry.id}`}>
                          {section === 'experience' ? 'Job Title' :
                           section === 'education' ? 'Degree / Course' :
                           section === 'project' ? 'Project Name' : 'Title'}
                        </label>
                        <input
                          id={`title-${entry.id}`}
                          type="text"
                          value={entry.title}
                          onChange={e => updateEntry(entry.id, { title: e.target.value })}
                          placeholder="e.g. Software Engineer"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor={`org-${entry.id}`}>
                          {section === 'experience' ? 'Company' :
                           section === 'education' ? 'Institution' : 'Organisation / Issuer'}
                        </label>
                        <input
                          id={`org-${entry.id}`}
                          type="text"
                          value={entry.org}
                          onChange={e => updateEntry(entry.id, { org: e.target.value })}
                          placeholder="e.g. Infosys"
                        />
                      </div>
                    </div>
                    <div className="entry-row">
                      <div className="form-group">
                        <label htmlFor={`start-${entry.id}`}>Start Date</label>
                        <input id={`start-${entry.id}`} type="month" value={entry.startDate}
                          onChange={e => updateEntry(entry.id, { startDate: e.target.value })} />
                      </div>
                      <div className="form-group">
                        <label htmlFor={`end-${entry.id}`}>End Date</label>
                        <input id={`end-${entry.id}`} type="month" value={entry.endDate}
                          disabled={entry.current}
                          onChange={e => updateEntry(entry.id, { endDate: e.target.value })} />
                      </div>
                      <label className="current-check">
                        <input type="checkbox" checked={entry.current}
                          onChange={e => updateEntry(entry.id, { current: e.target.checked })} />
                        <span>{section === 'experience' ? 'Currently working here' : 'Ongoing'}</span>
                      </label>
                    </div>
                    <div className="form-group">
                      <label htmlFor={`desc-${entry.id}`}>Description / Details</label>
                      <textarea
                        id={`desc-${entry.id}`}
                        value={entry.description}
                        onChange={e => updateEntry(entry.id, { description: e.target.value })}
                        rows={3}
                        placeholder="Describe your responsibilities, achievements, and impact…"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-remove-entry"
                    onClick={() => removeEntry(entry.id)}
                    aria-label={`Remove ${entry.title || 'this entry'}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          ))}

          {/* Public toggle */}
          <div className="resume-visibility">
            <label className="toggle-label">
              <input type="checkbox" checked={isPublic} onChange={e => setIsPublic(e.target.checked)} />
              <span className="toggle-track" aria-hidden="true" />
              <span>
                <strong>Make resume publicly accessible</strong>
                <small>Employers can view via a direct link</small>
              </span>
            </label>
          </div>
        </div>

        {/* Right: Preview */}
        <div className={`resume-preview-pane ${previewMode ? 'preview-mode-active' : ''}`} aria-live="polite">
          <div className="resume-preview-inner" id="resume-preview">
            <div className="preview-header">
              <h1>{user?.full_name || 'Your Name'}</h1>
              <p className="preview-contact">{user?.email}</p>
            </div>

            {summary && (
              <div className="preview-section">
                <h2>Professional Summary</h2>
                <p>{summary}</p>
              </div>
            )}

            {(Object.keys(SECTION_CONFIG) as SectionType[]).map(section => {
              const sEntries = entriesBySection(section);
              if (!sEntries.length) return null;
              return (
                <div key={section} className="preview-section">
                  <h2>{SECTION_CONFIG[section].label}</h2>
                  {sEntries.map(entry => (
                    <div key={entry.id} className="preview-entry">
                      <div className="preview-entry-header">
                        <div>
                          <strong>{entry.title}</strong>
                          {entry.org && <span className="preview-org"> — {entry.org}</span>}
                        </div>
                        <span className="preview-date">
                          {entry.startDate}
                          {entry.current ? ' — Present' : entry.endDate ? ` — ${entry.endDate}` : ''}
                        </span>
                      </div>
                      {entry.description && <p>{entry.description}</p>}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
