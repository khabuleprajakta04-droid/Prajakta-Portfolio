/**
 * Central portfolio data file for Prajakta Devidas Khabule.
 *
 * How to update later:
 * - Projects: paste each individual repository URL into its `githubUrl` field
 *   (and optional `liveDemoUrl` field). Keep each project URL unique.
 * - Resume & Certificates: you can upload your original PDF/image files directly
 *   in the browser UI (stored locally in IndexedDB) or place static files in
 *   /public and set `staticAssetUrl` on the corresponding entry.
 */

export type ProjectFilterCategory =
  | 'All'
  | 'AI & Vision'
  | 'Agentic AI'
  | 'IoT & AI'
  | 'Data Analytics'
  | 'Web Development';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortCategory: string;
  filterCategory: Exclude<ProjectFilterCategory, 'All'>;
  description: string;
  highlights?: string[];
  techStack: string[];
  imageUrl: string;
  imageAlt: string;
  /** Add the exact GitHub repository URL for this specific project when ready. */
  githubUrl: string | null;
  /** Optional working live demo URL. */
  liveDemoUrl: string | null;
}

export interface CertificationSlot {
  id: string;
  label: string;
  /** Optional path to a static image/PDF in /public/certificates/... */
  staticAssetUrl?: string | null;
}

export interface CertificationItem {
  id: string;
  title: string;
  organization?: string;
  association?: string;
  details: string[];
  slots: CertificationSlot[];
}

export interface SkillCategory {
  id: string;
  title: string;
  iconKey: 'code' | 'database' | 'chart' | 'globe' | 'users';
  skills: string[];
}

export interface TrainingItem {
  id: string;
  title: string;
  organization: string;
  summary: string;
}

export interface AchievementItem {
  id: string;
  recognition: string;
  event: string;
  type: 'Winner' | 'Runner-up';
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization?: string;
  institution: string;
  period?: string;
  status?: string;
}

export const PROFILE = {
  fullName: 'Prajakta Devidas Khabule',
  displayName: 'Prajakta Khabule',
  monogram: 'PK',
  headline: 'Final-Year AI & Data Science Engineering Student | Aspiring Software Developer | Data Analyst',
  heroIntro:
    'I am passionate about technology, problem-solving and building practical solutions. I enjoy working with programming, databases and data visualization to transform ideas into meaningful applications. I am continuously learning new technologies and looking for opportunities to grow as a software professional.',
  location: 'Solapur, Maharashtra, India',
  email: 'khabuleprajakta04@gmail.com',
  githubUrl: 'https://github.com/khabuleprajakta04',
  linkedinUrl: 'https://www.linkedin.com/in/prajakta-khabule-15b4532ab',
  degree: 'Bachelor of Engineering (B.E.)',
  shortDegree: 'B.E. AI & Data Science',
  specialization: 'Artificial Intelligence and Data Science',
  college: "Shree Siddheshwar Women's College of Engineering, Solapur",
  graduationYear: '2027',
  /** Optional path to a static resume PDF placed in /public/resume.pdf */
  staticResumeUrl: null as string | null,
  /** Optional path to a static portrait placed in /public/profile.jpg */
  staticPhotoUrl: null as string | null,
  summaryStats: [
    { label: 'Degree', value: 'B.E. AI & Data Science' },
    { label: 'Graduation', value: '2027 (Final Year)' },
    { label: 'Target Roles', value: 'Software, Java & Data' },
    { label: 'Highlight', value: 'Winner, PCCOE & Unstop' },
  ],
  focusAreas: [
    'Software Development',
    'Java Development',
    'Data Analytics',
    'Database Management',
    'Data Visualization',
  ],
};

export const ABOUT_PARAGRAPHS = [
  "I am a final-year Bachelor of Engineering student specializing in Artificial Intelligence and Data Science at Shree Siddheshwar Women's College of Engineering, Solapur, graduating in 2027. My academic focus sits at the intersection of dependable software engineering and practical data analytics.",
  'With foundational hands-on experience in Java, Python, SQL, MySQL, Power BI, and core web technologies, I enjoy structuring clean backends, organizing relational datasets, and transforming raw information into clear, decision-ready visualizations.',
  'Across academic and national-level technical competitions, I have developed real-world projects ranging from multi-face recognition attendance automation to agentic web accessibility and large-scale accident analytics. I bring analytical thinking, adaptability, and collaborative ownership to every team I join.',
];

export const CORE_STRENGTHS = [
  'Quick Learner',
  'Adaptability',
  'Leadership',
  'Problem Solving',
  'Teamwork',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    iconKey: 'code',
    skills: ['Java', 'Python', 'SQL'],
  },
  {
    id: 'database',
    title: 'Database',
    iconKey: 'database',
    skills: ['MySQL'],
  },
  {
    id: 'analytics',
    title: 'Data Analytics',
    iconKey: 'chart',
    skills: ['Power BI', 'Microsoft Excel', 'Data Analysis', 'Data Visualization'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    iconKey: 'globe',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'other',
    title: 'Other Skills',
    iconKey: 'users',
    skills: ['Problem Solving', 'Communication', 'Teamwork', 'Leadership'],
  },
];

export const TRAINING_PROGRAMS: TrainingItem[] = [
  {
    id: 'fuel-capgemini-training',
    title: 'Full Stack Java Development',
    organization: 'FUEL (Friends Union for Energising Lives) · In Association With Capgemini',
    summary: 'Structured training program in full-stack Java software development.',
  },
  {
    id: 'infosys-virtual-internship',
    title: 'Virtual Internship 6.0',
    organization: 'Infosys Springboard',
    summary: 'Completed the Infosys Springboard Virtual Internship 6.0 program.',
  },
  {
    id: 'mahindra-pride-training',
    title: 'Employability Skills Training',
    organization: 'Mahindra Pride Classroom · Naandi Foundation',
    summary: 'Structured training strengthening communication and career readiness.',
  },
];

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  'All',
  'AI & Vision',
  'Agentic AI',
  'IoT & AI',
  'Data Analytics',
  'Web Development',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'multi-face-attendance',
    index: '01',
    title: 'Multi-Face Detection Attendance System',
    shortCategory: 'AI & Computer Vision',
    filterCategory: 'AI & Vision',
    description:
      'Developed an AI-based attendance system using face recognition to detect multiple faces and automatically record student attendance. Includes student registration, attendance tracking and attendance percentage monitoring.',
    techStack: ['Python', 'Face Recognition', 'Streamlit', 'Node.js', 'MySQL'],
    imageUrl: '/src/assets/images/project_face_attendance_1798375177347.jpg',
    imageAlt: 'Geometric camera framing grid representing Multi-Face Detection Attendance System',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'agentic-web-accessibility',
    index: '02',
    title: 'Agentic AI-Based Web Accessibility System',
    shortCategory: 'Agentic AI',
    filterCategory: 'Agentic AI',
    description:
      'Developed an Agentic AI-based system to improve website accessibility for visually impaired and elderly users. Enables website navigation and interaction through natural-language commands.',
    techStack: ['Python', 'Artificial Intelligence', 'Agentic AI', 'Web Technologies'],
    imageUrl: '/src/assets/images/project_web_accessibility_1798375182303.jpg',
    imageAlt: 'Minimalist acoustic waveform over interface wireframes representing Agentic AI web accessibility',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'usa-road-accident-analysis',
    index: '03',
    title: 'USA Road Accident Data Analysis',
    shortCategory: 'Data Analytics & BI',
    filterCategory: 'Data Analytics',
    description:
      'Analyzed a large USA road accident dataset containing over 7 million records. Performed data cleaning, exploratory data analysis and geospatial analysis. Created interactive Power BI dashboards to identify accident patterns, severity and trends.',
    techStack: ['Python', 'Power BI', 'Excel', 'Data Analytics', 'Data Visualization'],
    imageUrl: '/src/assets/images/project_road_accident_analytics_1798375181593.jpg',
    imageAlt: 'Stylized deep-navy geospatial density map of the United States representing road accident analytics',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'kalpak-event-website',
    index: '04',
    title: 'Kalpak – National-Level Technical Event Website',
    shortCategory: 'Web Development',
    filterCategory: 'Web Development',
    description:
      "Developed a website for Kalpak, a national-level technical event organized by Shree Siddheshwar Women's College of Engineering. Designed an interactive platform to showcase technical and non-technical competitions, event information and registration details.",
    highlights: [
      'CodeSprint',
      'ByteBrawl Quiz',
      'Gaming Gauntlet',
      'Roborace',
      'WebWeavers',
      'Startup Spark',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Excel'],
    imageUrl: '/src/assets/images/project_kalpak_event_1798375182056.jpg',
    imageAlt: 'Architectural layered blueprint frames representing the Kalpak national-level technical event platform',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'resqtech',
    index: '05',
    title: 'ResQTECH – Smart Disaster Response and Emergency Communication System',
    shortCategory: 'IoT & Disaster Response',
    filterCategory: 'IoT & AI',
    description:
      'Developed a smart disaster response solution designed to support communication and emergency coordination during earthquake situations. The system integrates IoT, wireless communication, GPS and AI/ML-based analysis to assist in disaster monitoring and rescue operations.',
    techStack: [
      'ESP32',
      'Internet of Things (IoT)',
      'Artificial Intelligence and Machine Learning',
      'GPS',
      'ESP-NOW',
      'Firebase / Cloud Technologies',
      'React.js',
      'Node.js',
    ],
    imageUrl: '/src/assets/images/project_resqtech_iot_1798377038942.jpg',
    imageAlt: 'Minimalist deep-navy topographic mesh network illustrating ResQTECH emergency IoT communication',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'medical-hand-gesture-recognition',
    index: '06',
    title: 'Medical Hand Gesture Recognition System',
    shortCategory: 'Computer Vision',
    filterCategory: 'AI & Vision',
    description:
      'Developed a hand gesture recognition system focused on medical and healthcare applications. The system identifies hand gestures and interprets them to support gesture-based interaction.',
    techStack: [
      'Python',
      'Computer Vision',
      'Machine Learning',
      'Hand Gesture Recognition',
    ],
    imageUrl: '/src/assets/images/project_hand_gesture_medical_1798377038784.jpg',
    imageAlt: 'Geometric wireframe hand landmark silhouette above frosted-glass planes representing hand gesture recognition',
    githubUrl: null,
    liveDemoUrl: null,
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'infosys-internship',
    title: 'Infosys Springboard Virtual Internship 6.0',
    organization: 'Infosys Springboard',
    details: ['Original certificate slot ready for upload.'],
    slots: [{ id: 'infosys-internship-main', label: 'Infosys Springboard Virtual Internship 6.0' }],
  },
  {
    id: 'nptel-cncc',
    title: 'NPTEL – Cloud Computing and Computer Networks (CNCC)',
    organization: 'NPTEL',
    details: ['Original certificate slot ready for upload.'],
    slots: [{ id: 'nptel-cncc-main', label: 'NPTEL – Cloud Computing and Computer Networks (CNCC)' }],
  },
  {
    id: 'nptel-cert-2',
    title: 'NPTEL Certificate 2',
    organization: 'NPTEL',
    details: ['Exact course title and original certificate to be provided.'],
    slots: [{ id: 'nptel-cert-2-main', label: 'NPTEL Certificate 2' }],
  },
  {
    id: 'nptel-cert-3',
    title: 'NPTEL Certificate 3',
    organization: 'NPTEL',
    details: ['Exact course title and original certificate to be provided.'],
    slots: [{ id: 'nptel-cert-3-main', label: 'NPTEL Certificate 3' }],
  },
  {
    id: 'fuel-java',
    title: 'Full Stack Java Development',
    organization: 'FUEL (Friends Union for Energising Lives)',
    association: 'In Association With: Capgemini',
    details: ['Original certificate slot ready for upload.'],
    slots: [{ id: 'fuel-java-main', label: 'Full Stack Java Development Certificate' }],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'pccoe-winner',
    recognition: 'Winner',
    event: 'PCCOE National-Level Energy Contraption Competition',
    type: 'Winner',
  },
  {
    id: 'kalpak-runner-up',
    recognition: 'Runner-up',
    event: 'Kalpak National-Level Project Competition',
    type: 'Runner-up',
  },
  {
    id: 'unstop-ignitier-winner',
    recognition: 'Winner',
    event: 'Unstop Ignitier Project Competition',
    type: 'Winner',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'be-ai-ds',
    degree: 'Bachelor of Engineering',
    specialization: 'Artificial Intelligence and Data Science',
    institution: "Shree Siddheshwar Women's College of Engineering, Solapur",
    period: '2023–2027',
    status: 'Currently in Final Year',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Walchand College of Arts & Science',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'SVCS High School',
  },
];

export interface HackathonEntry {
  id: string;
  title: string;
  role: string;
  year: string;
  points: string[];
}

export interface LeadershipEntry {
  id: string;
  role: string;
  scope: string;
  points: string[];
}

export const HACKATHONS: HackathonEntry[] = [
  {
    id: 'sih-2024',
    title: 'Smart India Hackathon (SIH) 2024',
    role: 'Participant',
    year: '2024',
    points: [
      'Participated in Smart India Hackathon 2024.',
      'Collaborated with team members to work on a technology-based problem statement.',
      'Gained experience in teamwork, problem-solving and innovative thinking.',
    ],
  },
  {
    id: 'sih-2025',
    title: 'Smart India Hackathon (SIH) 2025',
    role: 'Participant',
    year: '2025',
    points: [
      'Participated in Smart India Hackathon 2025.',
      'Worked collaboratively on developing a solution to a real-world problem.',
      'Improved technical knowledge, collaboration and project development skills.',
    ],
  },
];

export const LEADERSHIP: LeadershipEntry[] = [
  {
    id: 'event-coordinator-dept',
    role: 'Event Coordinator – Department',
    scope: 'Departmental Technical & Non-Technical Events',
    points: [
      'Served as an Event Coordinator for departmental events.',
      'Assisted in planning, organizing and coordinating technical and non-technical activities.',
      'Collaborated with faculty members, student volunteers and participants to ensure smooth event execution.',
      'Developed leadership, communication, teamwork and organizational skills.',
    ],
  },
];

export interface ResumeProjectEntry {
  id: string;
  title: string;
  description: string;
  stack: string;
}

export const RESUME_DATA = {
  fullName: 'Prajakta Devidas Khabule',
  location: 'Solapur, Maharashtra, India',
  email: 'khabuleprajakta04@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/prajakta-khabule-15b4532ab',
  githubUrl: 'https://github.com/khabuleprajakta04',
  careerObjective:
    'Final-year Artificial Intelligence and Data Science engineering student with knowledge of Java, Python, SQL, MySQL and Power BI. Interested in software development and data analytics, with practical experience in developing projects. Eager to apply technical skills, learn new technologies and contribute to organizational growth.',
  skills: [
    { label: 'Programming Languages', items: 'Java, Python, SQL' },
    { label: 'Database', items: 'MySQL' },
    { label: 'Data Analytics', items: 'Power BI, Microsoft Excel, Data Analysis, Data Visualization' },
    { label: 'Web Technologies', items: 'HTML, CSS, JavaScript' },
    { label: 'Other Skills', items: 'Problem Solving, Teamwork, Leadership, Adaptability' },
  ],
  projects: [
    {
      id: 'multi-face-attendance',
      title: 'Multi-Face Detection Attendance System',
      description:
        'Developed an AI-based attendance system using face recognition to detect multiple faces and automatically record student attendance. Includes student registration, attendance tracking and attendance percentage monitoring.',
      stack: 'Python, Face Recognition, Streamlit, Node.js, MySQL',
    },
    {
      id: 'agentic-web-accessibility',
      title: 'Agentic AI-Based Web Accessibility System',
      description:
        'Developed an Agentic AI-based system to improve website accessibility for visually impaired and elderly users. Enables website navigation and interaction through natural-language commands.',
      stack: 'Python, Agentic AI, Artificial Intelligence, Web Technologies',
    },
    {
      id: 'usa-road-accident-analysis',
      title: 'USA Road Accident Data Analysis',
      description:
        'Analyzed over 7 million USA road accident records using data cleaning, exploratory data analysis and geospatial analysis. Created interactive Power BI dashboards to identify accident patterns and severity trends.',
      stack: 'Python, Power BI, Excel, Data Analytics',
    },
    {
      id: 'kalpak-event-website',
      title: 'Kalpak – National-Level Technical Event Website',
      description:
        "Developed a website for Kalpak, a national-level technical event organized by Shree Siddheshwar Women's College of Engineering. Created event information and registration sections for multiple technical and non-technical competitions.",
      stack: 'HTML, CSS, JavaScript, Excel',
    },
    {
      id: 'resqtech',
      title: 'ResQTECH – Smart Disaster Response and Emergency Communication System',
      description:
        'Developed an IoT-based disaster response solution integrating ESP32, wireless communication, GPS and AI/ML-based analysis to support emergency communication and disaster monitoring.',
      stack: 'ESP32, IoT, AI/ML, GPS, ESP-NOW, Firebase, React.js, Node.js',
    },
    {
      id: 'medical-hand-gesture-recognition',
      title: 'Medical Hand Gesture Recognition System',
      description:
        'Developed a hand gesture recognition system focused on medical and healthcare applications, using computer vision and machine learning to identify and interpret hand gestures.',
      stack: 'Python, Computer Vision, Machine Learning',
    },
  ] as ResumeProjectEntry[],
  certifications: [
    'Infosys Springboard Virtual Internship 6.0',
    'NPTEL – Cloud Computing and Computer Networks',
    'NPTEL – Second Certificate (exact title to be provided)',
    'NPTEL – Third Certificate (exact title to be provided)',
    'Full Stack Java Development – FUEL in association with Capgemini',
  ],
  achievements: [
    'Winner – PCCOE National-Level Energy Contraption Competition.',
    'Runner-up – Kalpak National-Level Project Competition.',
    'Winner – Unstop Ignitier Project Competition.',
  ],
  hackathons: [
    'Smart India Hackathon (SIH) 2024 – Participant.',
    'Smart India Hackathon (SIH) 2025 – Participant.',
  ],
  leadership: [
    'Event Coordinator – Department.',
  ],
  education: [
    {
      title: 'B.E. – Artificial Intelligence and Data Science',
      institution: "Shree Siddheshwar Women's College of Engineering, Solapur",
      period: '2023–2027 | Final Year',
    },
    {
      title: 'Higher Secondary Certificate (HSC)',
      institution: 'Walchand College of Arts & Science',
      period: '',
    },
    {
      title: 'Secondary School Certificate (SSC)',
      institution: 'SVCS High School',
      period: '',
    },
  ],
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
