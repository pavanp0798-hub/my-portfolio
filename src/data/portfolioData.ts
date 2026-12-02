export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web Apps' | 'Database & Systems';
  shortDescription: string;
  overview: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  repositoryUrl: string | null;
  liveDemoUrl: string | null;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
}

export const PROFILE = {
  name: 'Pavan Kumar Reddy C',
  shortName: 'Pavan C',
  role: 'B.Tech Computer Science Engineering Student',
  university: 'REVA University',
  location: 'Bengaluru, Karnataka, India',
  graduationYear: '2029',
  cgpa: '6.5',
  email: 'pavan0798@gmail.com',
  phone: '7022794717',
  github: 'https://github.com/pavanp0798-hub',
  linkedin: 'https://www.linkedin.com/in/pavan-c-916616384',
  resumePath: '/Pavan_Kumar_Reddy_C_Resume.pdf',
  portraitImage: '/src/assets/images/pavan_developer_portrait_1796201219498.jpg',
  heroIntro:
    'Undergraduate Computer Science student at REVA University building practical web applications with modern frontend interfaces and structured relational databases.',
  aboutParagraphs: [
    'I am Pavan Kumar Reddy C, a B.Tech Computer Science Engineering student at REVA University in Bengaluru, Karnataka, expected to graduate in 2029.',
    'My primary focus is software development, modern web technologies, and turning core programming concepts into clean, usable real-world applications. From interactive booking interfaces to academic portals and task management tools, I enjoy designing clear user flows backed by dependable logic and structured data.',
  ],
};

export const EDUCATION = {
  degree: 'B.Tech in Computer Science Engineering',
  institution: 'REVA University',
  location: 'Bengaluru, Karnataka, India',
  expectedGraduation: '2029',
  cgpa: '6.5',
  focusAreas: [
    'Data Structures & Problem Solving',
    'Web Application Development',
    'Relational Databases & SQL',
    'Software Engineering Fundamentals',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core procedural and scripting foundations',
    skills: ['C', 'Python', 'JavaScript'],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Responsive interfaces and component architecture',
    skills: ['HTML', 'CSS', 'React'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational schemas and query management',
    skills: ['MySQL', 'SQL', 'Supabase'],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Daily development and version control workflow',
    skills: ['VS Code', 'Git', 'GitHub'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'movie-ticket-booking',
    title: 'Movie Ticket Booking Website',
    category: 'Web Apps',
    shortDescription:
      'Interactive cinema booking web application allowing users to browse films, compare showtimes, and reserve seats with a clear booking summary.',
    overview:
      'Built as a responsive front-end booking workflow focused on clear visual hierarchy during showtime selection, seat layout interaction, and ticket confirmation steps.',
    highlights: [
      'Movie listing grid with showtime selection flow',
      'Interactive seat map state handling for selection and summary',
      'Responsive layout tailored for desktop and mobile viewports',
    ],
    technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
    image: '/src/assets/images/project_movie_booking_1796201219877.jpg',
    imageAlt: 'Movie Ticket Booking Website seat selection interface preview',
    repositoryUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'ipl-ticket-booking',
    title: 'IPL Ticket Booking Website',
    category: 'Web Apps',
    shortDescription:
      'Cricket match ticket reservation platform designed for browsing fixtures, selecting stadium stands, and reviewing match pass details.',
    overview:
      'Designed around high-clarity match discovery and stand selection so fans can navigate upcoming fixtures, review stadium seating zones, and prepare ticket bookings smoothly.',
    highlights: [
      'Fixture schedule cards with match venue and timing details',
      'Stadium stand selection interface with ticket quantity summary',
      'Clean mobile-friendly navigation and booking review layout',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
    image: '/src/assets/images/project_ipl_booking_1796201220337.jpg',
    imageAlt: 'IPL Ticket Booking Website stadium tiers and match pass preview',
    repositoryUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'online-assignment-submission',
    title: 'Online Assignment Submission System',
    category: 'Database & Systems',
    shortDescription:
      'Structured academic portal enabling students to track course deadlines, organize deliverables, and submit assignments digitally.',
    overview:
      'Created to streamline coursework tracking and submission workflows by pairing a clear student dashboard UI with structured relational data modeling.',
    highlights: [
      'Course-wise assignment checklist and deadline visibility',
      'Structured submission workflow for coursework files and notes',
      'Relational database schema design for courses and submissions',
    ],
    technologies: ['React', 'JavaScript', 'SQL', 'Supabase'],
    image: '/src/assets/images/project_assignment_portal_1796201222063.jpg',
    imageAlt: 'Online Assignment Submission System coursework portal preview',
    repositoryUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'taskflow',
    title: 'TaskFlow – Smart To-Do Management Website',
    category: 'Web Apps',
    shortDescription:
      'Focused task management web application built to help organize daily priorities, track completion status, and maintain steady workflow momentum.',
    overview:
      'TaskFlow emphasizes distraction-free task organization with straightforward creation, status updates, and priority grouping in a responsive React interface.',
    highlights: [
      'Clean task creation, completion toggle, and status filtering',
      'Organized workflow layout separating active and completed work',
      'Fast client-side state updates with minimal visual clutter',
    ],
    technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
    image: '/src/assets/images/project_taskflow_app_1796201222049.jpg',
    imageAlt: 'TaskFlow Smart To-Do Management Website board preview',
    repositoryUrl: null,
    liveDemoUrl: null,
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'udemy-python',
    title: 'Python',
    issuer: 'Udemy',
    focus: 'Core Python syntax, functions, control flow, and problem-solving fundamentals.',
  },
  {
    id: 'udemy-dsa',
    title: 'Data Structures',
    issuer: 'Udemy',
    focus: 'Foundational data structures, algorithmic thinking, and structured problem solving.',
  },
  {
    id: 'wadhwani',
    title: 'Wadhwani Foundation Certification',
    issuer: 'Wadhwani Foundation',
    focus: 'Career readiness, structured communication, and practical workplace problem solving.',
  },
];
