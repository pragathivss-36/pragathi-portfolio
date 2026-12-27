/**
 * Central configuration for Pragathi's portfolio.
 * Update social profile URLs, contact details, or add new certificates here.
 */

export const PROFILE = {
  name: 'Pragathi',
  fullNameOnCertificates: 'VSS Pragathi',
  roleLabel: 'Computer Science · AI & Data Science',
  heroImage: './images/pragathi-portrait.jpg',
  heroImageAlt: 'Portrait of Pragathi smiling against a textured concrete wall',
  aboutImage: './images/pragathi-full.jpg',
  aboutImageAlt: 'Pragathi seated against a grey concrete gallery wall',
  interests: [
    'Python programming',
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Learning',
    'Data Science',
    'Computer Vision',
  ],
} as const;

export const CONTACT = {
  email: 'pragathivss36@gmail.com',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=pragathivss36%40gmail.com',
  mailtoUrl: 'mailto:pragathivss36@gmail.com',
  phoneDisplay: '+91 6303089592',
  telUrl: 'tel:+916303089592',
} as const;

/**
 * Replace the placeholder strings below with Pragathi's exact profile URLs.
 * Every social link across the header, contact section, and footer reads from here.
 */
export const SOCIAL_LINKS = {
  github: {
    label: 'GitHub',
    url: 'https://github.com/pragathivss-36',
  },
  linkedin: {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/pragathi-vss-1522463b0/',
  },
} as const;

export function isConfiguredUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}

export interface SkillGroup {
  index: string;
  category: string;
  summary: string;
  items: {
    name: string;
    context: string;
  }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    category: 'Programming Languages',
    summary: 'Core languages for problem-solving, application logic, and scripting.',
    items: [
      {
        name: 'Python',
        context: 'Primary language across ML pipelines, Flask, and FastAPI backends',
      },
      {
        name: 'C',
        context: 'Foundational programming, memory logic, and core algorithms',
      },
      {
        name: 'Java',
        context: 'Object-oriented programming and structured software fundamentals',
      },
    ],
  },
  {
    index: '02',
    category: 'Data Science & Libraries',
    summary: 'Tools for preparing datasets, numerical arrays, and structured analysis.',
    items: [
      {
        name: 'NumPy',
        context: 'Array preprocessing, tensor reshaping, and numerical inference steps',
      },
      {
        name: 'Pandas',
        context: 'Tabular data handling, cleaning, and exploratory analysis workflows',
      },
      {
        name: 'Data Science',
        context: 'Case-study driven modeling, feature preparation, and evaluation concepts',
      },
      {
        name: 'Matplotlib',
        context: 'Plotting charts, distributions, and visual outputs in Python workflows',
      },
      {
        name: 'Seaborn',
        context: 'Statistical data visualization built on top of Matplotlib',
      },
      {
        name: 'Scikit-learn (sklearn)',
        context: 'Classical machine learning algorithms, preprocessing, and model evaluation',
      },
    ],
  },
  {
    index: '03',
    category: 'AI & Deep Learning',
    summary: 'Building and serving neural networks for visual classification tasks.',
    items: [
      {
        name: 'TensorFlow',
        context: 'Loading Keras models and serving CPU-friendly image inference via Flask',
      },
      {
        name: 'Convolutional Neural Networks (CNN)',
        context: 'Image classification architecture explored in the Brain MRI Scan project',
      },
      {
        name: 'PyTorch',
        context: 'Deep learning framework for tensor computation and neural network modeling',
      },
      {
        name: 'Keras',
        context: 'High-level neural network API used with the Brain MRI Scan model',
      },
      {
        name: 'Generative AI (Gen AI)',
        context: 'LLM integration and prompt-driven workflows explored in CareerCompass AI',
      },
    ],
  },
  {
    index: '04',
    category: 'Developer Tools',
    summary: 'Backend frameworks, version control, and databases used in projects.',
    items: [
      {
        name: 'FastAPI',
        context: 'Python REST API framework powering the CareerCompass AI backend',
      },
      {
        name: 'Git',
        context: 'Version control for tracking code history and iterative development',
      },
      {
        name: 'GitHub',
        context: 'Repository hosting and project collaboration',
      },
      {
        name: 'PostgreSQL',
        context: 'Relational database configured with SQLAlchemy and Alembic migrations',
      },
    ],
  },
];

export interface EducationItem {
  index: string;
  degree: string;
  institution: string;
  details: { label: string; value: string }[];
}

export const EDUCATION: EducationItem[] = [
  {
    index: '01',
    degree: 'B.Tech — Artificial Intelligence & Data Science',
    institution: 'Narayana Engineering College',
    details: [
      { label: 'Status', value: 'Currently Pursuing' },
      { label: 'Expected Graduation', value: '2029' },
    ],
  },
  {
    index: '02',
    degree: 'Intermediate',
    institution: 'Narayana Junior College',
    details: [
      { label: 'Percentage', value: '95.9%' },
      { label: 'Passing Year', value: '2025' },
    ],
  },
  {
    index: '03',
    degree: '10th Class',
    institution: 'Narayana Concept High School, Vanasthalipuram, Hyderabad',
    details: [
      { label: 'Percentage', value: '92%' },
      { label: 'Passing Year', value: '2023' },
    ],
  },
];

export const BRAIN_MRI_PIPELINE = [
  {
    step: '01',
    label: 'MRI Upload',
    file: 'POST /predict',
    detail:
      'Accepts PNG, JPG, or JPEG brain MRI images (up to 16 MB) through a Flask multipart upload endpoint with extension checks.',
  },
  {
    step: '02',
    label: 'Preprocess',
    file: 'target_size = (224, 224)',
    detail:
      'Loads image bytes in memory, resizes to 224 × 224 pixels via Keras utils, converts to a NumPy array, and expands the batch dimension.',
  },
  {
    step: '03',
    label: 'Model Inference',
    file: 'PM (1).keras · CPU',
    detail:
      'Passes the prepared tensor through the loaded TensorFlow/Keras model with single-threaded CPU execution configured for Render deployment.',
  },
  {
    step: '04',
    label: '4-Class Output',
    file: 'JSON probability breakdown',
    detail:
      'Returns the highest-scoring label and sorted per-class probabilities across Non Demented, Very Mild Demented, Mild Demented, and Moderate Demented.',
  },
] as const;

export const CAREER_COMPASS_MODULES = [
  {
    id: 'resume',
    label: 'Resume & ATS',
    detail:
      'Parses uploaded PDF and DOCX resumes using PyMuPDF, pdfplumber, and python-docx to extract sections, identify JD keyword gaps, and export improved DOCX drafts.',
  },
  {
    id: 'discovery',
    label: 'Career Discovery',
    detail:
      'Generates role recommendations mapped to a user’s skills, interests, and background across AI, ML, Data Science, Cloud, and Software tracks.',
  },
  {
    id: 'gap',
    label: 'Gap & Roadmap',
    detail:
      'Compares current strengths against target roles and structures phase-by-phase learning roadmaps with custom milestones and progress tracking.',
  },
  {
    id: 'interview',
    label: 'Mock Interview',
    detail:
      'Runs technical, HR, and mixed practice sessions with rubric-based scoring and stronger answer guidance backed by structured JSON responses.',
  },
  {
    id: 'chat',
    label: 'Mentor Chatbot',
    detail:
      'Context-aware conversation workspace supporting English, Hindi, and Telugu with saved conversation history stored in the relational backend.',
  },
  {
    id: 'jobs',
    label: 'Jobs & GitHub',
    detail:
      'Includes job matching, factual cover letter drafting, an application tracker, and public GitHub REST API inspection for README and language feedback.',
  },
] as const;

export const PROJECTS = {
  brainMri: {
    index: '01',
    title: 'Brain MRI Scan',
    subtitle: 'Deep Learning Image Classification Web App',
    repoUrl: 'https://github.com/pragathivss-36/brainMRIscan',
    liveUrl: 'https://brainmriscan-2.onrender.com',
    summary:
      'A Flask web application that serves a trained TensorFlow/Keras deep learning model (PM (1).keras) to classify uploaded brain MRI images into four categories for Alzheimer’s disease exploration.',
    note: 'Built as a learning and demonstration prototype. It is not clinically validated and is not intended for medical diagnosis.',
    classes: [
      'Non Demented',
      'Very Mild Demented',
      'Mild Demented',
      'Moderate Demented',
    ],
    specs: [
      { label: 'Backend', value: 'Flask 3.1 · Gunicorn' },
      { label: 'Inference', value: 'TensorFlow 2.19 (CPU)' },
      { label: 'Input Format', value: 'PNG / JPG / JPEG · 224 × 224' },
      { label: 'Deployment', value: 'Render Web Service' },
    ],
    tags: ['Python', 'TensorFlow', 'Keras', 'NumPy', 'Pillow', 'Flask'],
  },
  careerCompass: {
    index: '02',
    title: 'CareerCompass AI',
    subtitle: 'Full-Stack AI Career Development Platform',
    repoUrl: 'https://github.com/pragathivss-36/careercompassai',
    liveUrl: 'https://careercompassai-gamma.vercel.app',
    summary:
      'A full-stack career guidance platform built during PromptWars × Narayana 2026. It combines a Next.js TypeScript frontend with a FastAPI backend, SQLAlchemy database models, and OpenRouter-hosted NVIDIA Nemotron models.',
    note: 'Supports PostgreSQL (via Alembic migrations & Docker Compose) with a zero-config SQLite fallback for local development.',
    specs: [
      { label: 'Frontend', value: 'Next.js 14 · TypeScript · Recharts' },
      { label: 'Backend', value: 'FastAPI · SQLAlchemy · Alembic' },
      { label: 'AI Provider', value: 'OpenRouter · NVIDIA Nemotron' },
      { label: 'Docs & Auth', value: 'PyMuPDF · pdfplumber · bcrypt' },
    ],
    tags: ['TypeScript', 'Next.js', 'FastAPI', 'PostgreSQL', 'OpenRouter', 'SQLAlchemy'],
  },
} as const;

export const HACKATHON = {
  event: 'PromptWars × Narayana!',
  organizer: 'Hack2skill (H2S) · Google for Developers · Build with AI',
  venue: 'Narayana Engineering College (Autonomous), Nellore',
  duration: '8-hour one-day hackathon',
  date: '10/12/2026',
  statusLabel: 'Participation & Shortlisting',
  description:
    'Participated in PromptWars × Narayana!, an intensive 8-hour vibe-coding hackathon organised by Hack2skill. During the event, engaged in rapid prototyping and deployed a working AI prototype using Google Antigravity, earning a Certificate of Shortlisting.',
  relatedProjectNote: 'Built the CareerCompass AI prototype during the PromptWars × Narayana 2026 theme on AI for education, employability, and career development.',
  certificateId: 'promptwars-narayana-shortlisting',
} as const;

export interface Certificate {
  id: string;
  title: string;
  typeLabel: string;
  issuer: string;
  recipient: string;
  dateLabel: string;
  issuedLabel?: string;
  location?: string;
  description: string;
  pdfPath: string;
  previewImage: string;
  verifyUrl?: string;
}

/**
 * To add a new certificate:
 * 1. Drop the PDF (and optional preview PNG) into public/certificates/
 * 2. Append one entry below.
 */
export const CERTIFICATES: Certificate[] = [
  {
    id: 'promptwars-narayana-shortlisting',
    title: 'Certificate of Shortlisting — PromptWars × Narayana!',
    typeLabel: 'Hackathon Shortlisting',
    issuer: 'Google for Developers · Hack2skill (H2S) · Build with AI',
    recipient: 'VSS PRAGATHI',
    dateLabel: '10/12/2026',
    location: 'Nellore',
    description:
      'Shortlisted in PromptWars × Narayana! for actively engaging in the one-day vibe-coding hackathon and deploying a working AI prototype using Google Antigravity.',
    pdfPath: './certificates/promptwars-narayana-shortlisting.pdf',
    previewImage: './certificates/promptwars-narayana-shortlisting.png',
  },
  {
    id: 'infosys-ml-diabetes-prediction',
    title: 'Machine Learning Python Case Study - Diabetes Prediction',
    typeLabel: 'Course Completion',
    issuer: 'Infosys Springboard',
    recipient: 'Pragathi VSS',
    dateLabel: 'August 19, 2026',
    issuedLabel: 'Issued August 22, 2026',
    description:
      'Completed the Infosys Springboard case-study course exploring machine learning workflows in Python applied to diabetes prediction.',
    pdfPath: './certificates/infosys-ml-diabetes-prediction.pdf',
    previewImage: './certificates/infosys-ml-diabetes-prediction.png',
    verifyUrl: 'https://verify.onwingspan.com',
  },
  {
    id: 'infosys-application-development',
    title: 'Application Development',
    typeLabel: 'Course Completion',
    issuer: 'Infosys Springboard',
    recipient: 'Pragathi VSS',
    dateLabel: 'August 18, 2026',
    issuedLabel: 'Issued August 19, 2026',
    description:
      'Completed the Infosys Springboard course covering foundational application development concepts and practices.',
    pdfPath: './certificates/infosys-application-development.pdf',
    previewImage: './certificates/infosys-application-development.png',
    verifyUrl: 'https://verify.onwingspan.com',
  },
];
