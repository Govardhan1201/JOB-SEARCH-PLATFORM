// Disability Categories
export const DISABILITY_CATEGORIES = [
  { id: 'visual', label: 'Visual Impairment', icon: '👁️', description: 'Blindness, low vision, colour blindness' },
  { id: 'hearing', label: 'Hearing Impairment', icon: '🦻', description: 'Deafness, hard of hearing' },
  { id: 'locomotor', label: 'Locomotor Disability', icon: '♿', description: 'Mobility impairment, limb differences, paralysis' },
  { id: 'speech', label: 'Speech & Language Impairment', icon: '🗣️', description: 'Aphasia, stammering, mutism' },
  { id: 'intellectual', label: 'Intellectual Disability', icon: '🧠', description: 'Cognitive, learning differences' },
  { id: 'psychiatric', label: 'Psychiatric Disability', icon: '💙', description: 'Mental health conditions, psychosocial disability' },
  { id: 'neurodivergent', label: 'Neurodivergent', icon: '⚡', description: 'Autism, ADHD, dyslexia, dyscalculia' },
  { id: 'chronic', label: 'Chronic Illness', icon: '🌿', description: 'Chronic fatigue, autoimmune, diabetes-related' },
  { id: 'multiple', label: 'Multiple Disabilities', icon: '🌟', description: 'Combination of two or more disabilities' },
  { id: 'other', label: 'Other / Not Listed', icon: '➕', description: 'Other conditions not listed above' },
];

// Accommodation Types
export const ACCOMMODATION_TYPES = [
  { id: 'screen_reader', label: 'Screen Reader Compatible Systems', category: 'digital' },
  { id: 'captions', label: 'Live Captions / Transcriptions', category: 'communication' },
  { id: 'sign_language', label: 'Sign Language Interpreter', category: 'communication' },
  { id: 'wheelchair', label: 'Wheelchair Accessible Workplace', category: 'physical' },
  { id: 'flexible_hours', label: 'Flexible Working Hours', category: 'schedule' },
  { id: 'remote_work', label: 'Remote / Work from Home Option', category: 'schedule' },
  { id: 'braille', label: 'Braille Materials Available', category: 'digital' },
  { id: 'magnification', label: 'Screen Magnification Software', category: 'digital' },
  { id: 'ergonomic', label: 'Ergonomic Workstation Setup', category: 'physical' },
  { id: 'parking', label: 'Accessible Parking', category: 'physical' },
  { id: 'elevator', label: 'Elevator / Lift Access', category: 'physical' },
  { id: 'restroom', label: 'Accessible Restrooms', category: 'physical' },
  { id: 'job_coach', label: 'Job Coach / Mentor Support', category: 'support' },
  { id: 'written_comm', label: 'Written Communication Preferred', category: 'communication' },
  { id: 'no_phone', label: 'Non-Phone-Based Role', category: 'communication' },
  { id: 'reduced_noise', label: 'Reduced-Noise Workspace', category: 'physical' },
  { id: 'frequent_breaks', label: 'Frequent Break Allowance', category: 'schedule' },
  { id: 'interview_support', label: 'Accessible Interview Process', category: 'hiring' },
];

// Assistive Technologies
export const ASSISTIVE_TECHNOLOGIES = [
  'Screen Reader (NVDA, JAWS, VoiceOver)',
  'Screen Magnifier (ZoomText, Windows Magnifier)',
  'Voice Control (Dragon NaturallySpeaking)',
  'Alternative Keyboard / Mouse',
  'Braille Display',
  'Text-to-Speech Software',
  'Live Captions Software',
  'AAC Device (Augmentative Communication)',
  'Eye Tracking Software',
  'Switch Access Device',
];

// Work Modes
export const WORK_MODES = [
  { value: 'remote', label: 'Remote' },
  { value: 'onsite', label: 'On-site' },
  { value: 'hybrid', label: 'Hybrid' },
];

// Employment Types
export const EMPLOYMENT_TYPES = [
  { value: 'full_time', label: 'Full-time' },
  { value: 'part_time', label: 'Part-time' },
  { value: 'contract', label: 'Contract' },
  { value: 'freelance', label: 'Freelance' },
  { value: 'internship', label: 'Internship' },
  { value: 'apprenticeship', label: 'Apprenticeship' },
];

// Industries
export const INDUSTRIES = [
  'Information Technology',
  'Banking & Finance',
  'Healthcare',
  'Education & Training',
  'Government & Public Sector',
  'Manufacturing',
  'Retail & E-commerce',
  'Media & Entertainment',
  'NGO & Social Sector',
  'Legal Services',
  'Hospitality & Tourism',
  'Transportation & Logistics',
  'Telecommunications',
  'Research & Development',
  'Architecture & Design',
  'Accounting & Taxation',
  'Marketing & Advertising',
  'Human Resources',
  'Administrative & Support',
  'Other',
];

// Skills
export const COMMON_SKILLS = [
  'Microsoft Office', 'Data Entry', 'Customer Support', 'Content Writing',
  'Graphic Design', 'Web Development', 'Python', 'Java', 'JavaScript',
  'React', 'Node.js', 'SQL', 'Excel', 'Data Analysis',
  'Project Management', 'Digital Marketing', 'SEO', 'Social Media',
  'Accounting', 'Tally', 'Sales', 'Communication', 'Research',
  'Video Editing', 'UI/UX Design', 'Figma', 'AutoCAD', 'Teaching',
  'Translation', 'Transcription', 'Quality Assurance',
];

// States (India)
export const INDIA_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi (NCT)', 'Chandigarh', 'Puducherry',
];

// Application Statuses
export const APPLICATION_STATUSES = {
  applied: { label: 'Applied', color: 'info' },
  under_review: { label: 'Under Review', color: 'warning' },
  shortlisted: { label: 'Shortlisted', color: 'primary' },
  interview: { label: 'Interview', color: 'primary' },
  selected: { label: 'Selected', color: 'success' },
  rejected: { label: 'Not Selected', color: 'danger' },
} as const;

// Verification Statuses
export const VERIFICATION_STATUSES = {
  not_submitted: { label: 'Not Submitted', color: 'neutral' },
  pending: { label: 'Under Review', color: 'warning' },
  verified: { label: 'Verified', color: 'success' },
  rejected: { label: 'Rejected', color: 'danger' },
  needs_review: { label: 'Additional Info Needed', color: 'warning' },
} as const;
