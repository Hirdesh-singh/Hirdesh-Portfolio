export interface NavItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  title: string;
  code: string;
  accent: 'sky' | 'indigo' | 'cyan' | 'violet' | 'emerald';
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  sourceUrl: string;
  sourceNote?: string;
  featured?: boolean;
  architectureSteps: string[];
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  credentialTag: string;
  highlights: string[];
}

export const PERSONAL_INFO = {
  name: 'Hirdesh Singh',
  monogram: '<HS />',
  headline: "Hi, I'm Hirdesh Singh.",
  intro:
    'Computer Science undergraduate at VIT Bhopal University. I build scalable backend REST APIs, full-stack web applications, and real-time computer vision systems.',
  roles: [
    'Full-Stack Developer',
    'Backend Engineer (Spring Boot & Flask)',
    'Computer Vision & GenAI Enthusiast',
  ],
  university: 'VIT Bhopal University (B.Tech CSE, 2023 - 2027)',
  cgpa: '8.54 / 10',
  focusAreas: 'REST API Architecture, Computer Vision, DSA',
  status: 'Open to Software Engineering Internships',
  email: '22hirdesh@gmail.com',
  phoneDisplay: '+91 9084130259',
  phoneHref: 'tel:+919084130259',
  githubUsername: 'Hirdesh-singh',
  githubUrl: 'https://github.com/Hirdesh-singh',
  linkedinUrl: 'http://www.linkedin.com/in/hirdesh-singh22',
  resumePath: '/Hirdesh_Singh_Resume.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience & Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    code: '01 // CORE',
    accent: 'sky',
    skills: ['Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    title: 'Backend & Frameworks',
    code: '02 // SERVER',
    accent: 'indigo',
    skills: [
      'Spring Boot',
      'Spring MVC',
      'Spring Data JPA',
      'Hibernate',
      'Flask',
      'REST APIs',
    ],
  },
  {
    title: 'AI & Computer Vision',
    code: '03 // VISION',
    accent: 'cyan',
    skills: [
      'YOLOv8',
      'OpenCV',
      'pyttsx3',
      'Generative AI & Prompt Engineering',
    ],
  },
  {
    title: 'Frontend Development',
    code: '04 // INTERFACE',
    accent: 'violet',
    skills: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    title: 'Databases & Tools',
    code: '05 // INFRA',
    accent: 'emerald',
    skills: ['MySQL', 'MongoDB', 'Git', 'GitHub', 'Postman', 'Linux'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'medicare',
    title: 'MediCare - Online Disease Prediction & Doctor Appointment System',
    subtitle: 'Full-Stack Healthcare Platform',
    description:
      'Full-stack healthcare platform featuring separated Admin, Doctor, and Patient workflows. Supports automated disease prediction, real-time doctor appointment bookings, and role-based access control.',
    techStack: ['React.js', 'JavaScript', 'MongoDB', 'REST APIs', 'HTML5', 'CSS3'],
    liveUrl: 'https://doctor-meds-frontend.onrender.com/',
    sourceUrl: 'http://tinyurl.com/2nr243ks',
    featured: true,
    architectureSteps: [
      'Role-Based Auth (Admin / Doctor / Patient)',
      'Symptom Predictor Engine',
      'Real-Time Slot Booking & MongoDB Persistence',
    ],
  },
  {
    id: 'smart-navigation',
    title: 'Smart Navigation System for Visually Impaired',
    subtitle: 'Real-Time Edge Vision Pipeline',
    description:
      'Real-time object and obstacle detection pipeline on live camera feeds using YOLOv8 and OpenCV. Features a modular pipeline (Detection → Decision Logic → Voice Alerts via pyttsx3) connected to a Flask backend and UI.',
    techStack: ['Python', 'YOLOv8', 'OpenCV', 'Flask', 'pyttsx3'],
    sourceUrl: 'https://github.com/Hirdesh-singh',
    sourceNote: 'Smart Navigation System',
    architectureSteps: ['YOLOv8 + OpenCV Feed', 'Decision Logic', 'pyttsx3 Voice Alerts'],
  },
  {
    id: 'employee-management',
    title: 'Employee Management System',
    subtitle: 'Enterprise Spring Boot REST API',
    description:
      'Enterprise-grade RESTful application built using a layered Controller-Service-Repository pattern. Features comprehensive CRUD operations, strict request validation, structured logging, and custom exception handling.',
    techStack: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'MySQL', 'Postman'],
    sourceUrl: 'http://tinyurl.com/38rwxean',
    architectureSteps: ['Controller Validation', 'Service Layer & Logging', 'JPA / MySQL Repository'],
  },
  {
    id: 'nextgen-ballot',
    title: 'NextGen-Ballot',
    subtitle: 'Full-Stack / Web3 / Secure Systems',
    description:
      'A modern, secure digital voting and ballot management system designed for transparent election workflows, voter authentication, and real-time verifiable tallying.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Tailwind CSS'],
    sourceUrl: 'https://github.com/Hirdesh-singh/NextGen-Ballot',
    architectureSteps: [
      'Voter Authentication',
      'Tamper-Resistant Ballot Flow',
      'Real-Time Verifiable Tally',
    ],
  },
  {
    id: 'lmsystem',
    title: 'LMSystem (Library / Learning Management System)',
    subtitle: 'Enterprise / Management Platform',
    description:
      'Comprehensive management platform implementing structured role-based access for cataloging, user issuance, tracking, and automated inventory record management.',
    techStack: ['Java', 'Spring Boot', 'MySQL', 'REST APIs', 'Hibernate', 'React'],
    sourceUrl: 'https://github.com/Hirdesh-singh/LMSystem',
    architectureSteps: [
      'Role-Based Access Control',
      'Catalog & Issuance Service',
      'MySQL Inventory Ledger',
    ],
  },
  {
    id: 'sewasetu-portal',
    title: 'SewaSetu Portal',
    subtitle: 'Public Services / Citizen Portal',
    description:
      'Citizen-centric digital service portal built to streamline citizen requests, public utility grievance logging, and administrative processing workflows with role-based routing.',
    techStack: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    sourceUrl: 'https://github.com/Hirdesh-singh/sewasetu-portal',
    architectureSteps: [
      'Citizen Grievance Intake',
      'Role-Based Routing Engine',
      'Admin Status Resolution',
    ],
  },
];

export const KEY_METRICS: MetricItem[] = [
  {
    value: '250+ Problems Solved',
    label: 'Algorithmic Problem Solving',
    detail: 'LeetCode & GeeksforGeeks',
  },
  {
    value: '8.54 / 10 CGPA',
    label: 'Academic Standing',
    detail: 'VIT Bhopal University',
  },
  {
    value: 'NSS Mega Volunteer',
    label: 'Community Leadership',
    detail: '10,000 Tree Plantation Drive',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Google IT Support Professional Certificate',
    issuer: 'Google',
    credentialTag: 'SYSTEMS & SUPPORT',
    highlights: [
      'Linux administration, troubleshooting methodologies, and system security',
      'Root-cause debugging workflows across OS, hardware, and network layers',
    ],
  },
  {
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Coursera',
    credentialTag: 'NETWORKING',
    highlights: [
      'TCP/IP stack, DNS, HTTP/HTTPS, routing, and packet-level diagnostics',
      'Foundational transport reliability concepts applied to REST API design',
    ],
  },
];
