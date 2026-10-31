import { Skill, Project, LearningGoal } from '../types';

export const PERSONAL_INFO = {
  name: 'Pavan',
  role: 'B.Tech Computer Science & Engineering Student',
  tagline: 'Passionate about learning new technologies, software development, and building real-world web applications.',
  email: 'pavanp0798@gmail.com',
  github: 'https://github.com/pavanp0798-hub',
  repoUrl: 'https://github.com/pavanp0798-hub/my-portfolio',
  status: 'Open to Internship & Junior Developer Roles',
  location: 'India',
  bio: [
    'I am an aspiring software engineer pursuing my Bachelor of Technology (B.Tech) in Computer Science and Engineering. I have a strong foundation in core programming languages like C and Python, combined with hands-on experience in modern web development technologies including HTML5, CSS3, JavaScript, and databases.',
    'I enjoy translating logical problem-solving into responsive, user-friendly digital products. My portfolio highlights interactive applications such as the Movie Ticket Booking Website, IPL Cricket Match Ticket Booking Platform, and an Online Assignment Submission System.',
    'Currently dedicated to expanding my software engineering expertise with deep dives into advanced JavaScript, full-stack web frameworks, and scalable database systems.'
  ],
  education: {
    degree: 'Bachelor of Technology (B.Tech)',
    major: 'Computer Science and Engineering',
    focus: 'Data Structures, Algorithms, Web Technologies, Database Systems & Software Engineering'
  }
};

export const SKILLS: Skill[] = [
  // Programming
  {
    name: 'C Programming',
    category: 'programming',
    proficiency: 85,
    experienceLevel: 'Proficient',
    description: 'Strong foundation in structured programming, pointers, memory allocation, algorithms, and core computer science fundamentals.',
    icon: 'Terminal',
    tags: ['Algorithms', 'Pointers', 'Data Structures', 'Memory Management']
  },
  {
    name: 'Python',
    category: 'programming',
    proficiency: 82,
    experienceLevel: 'Proficient',
    description: 'Object-oriented programming, data structures, scripting, backend logic, and automated workflows.',
    icon: 'Code2',
    tags: ['OOP', 'Scripting', 'Backend Logic', 'Algorithms']
  },
  {
    name: 'JavaScript',
    category: 'programming',
    proficiency: 80,
    experienceLevel: 'Intermediate',
    description: 'Modern ES6+ syntax, asynchronous programming (Promises, async/await), DOM manipulation, and interactive client-side logic.',
    icon: 'FileCode',
    tags: ['ES6+', 'Async/Await', 'DOM API', 'Event-Driven']
  },

  // Web Development
  {
    name: 'HTML5',
    category: 'web',
    proficiency: 90,
    experienceLevel: 'Proficient',
    description: 'Semantic markup, accessible web standards, modern form controls, multimedia integration, and SEO fundamentals.',
    icon: 'Layout',
    tags: ['Semantic HTML', 'Accessibility', 'Forms', 'Structure']
  },
  {
    name: 'CSS3 & Modern Styling',
    category: 'web',
    proficiency: 86,
    experienceLevel: 'Proficient',
    description: 'Responsive layouts with Flexbox and Grid, keyframe animations, UI components, and modern utility-first styling.',
    icon: 'Palette',
    tags: ['Flexbox', 'CSS Grid', 'Responsive Design', 'Transitions']
  },
  {
    name: 'Web Technologies & React',
    category: 'web',
    proficiency: 78,
    experienceLevel: 'Intermediate',
    description: 'Single Page Application architectures, reusable component design, state management, and modern front-end tooling.',
    icon: 'Layers',
    tags: ['React', 'SPA', 'State Management', 'Component Architecture']
  },

  // Databases
  {
    name: 'SQL',
    category: 'database',
    proficiency: 82,
    experienceLevel: 'Proficient',
    description: 'Structured queries, complex multi-table joins, indexing, database normalisation, and schema design.',
    icon: 'Database',
    tags: ['Queries', 'Joins', 'Aggregations', 'Schema Design']
  },
  {
    name: 'MySQL',
    category: 'database',
    proficiency: 80,
    experienceLevel: 'Proficient',
    description: 'Relational database administration, ACID transactions, foreign keys, stored procedures, and CRUD operations.',
    icon: 'Server',
    tags: ['Relational DB', 'ACID', 'Transactions', 'Foreign Keys']
  },
  {
    name: 'Supabase',
    category: 'database',
    proficiency: 75,
    experienceLevel: 'Intermediate',
    description: 'Cloud Postgres backend-as-a-service, real-time subscriptions, RESTful querying, and integrated authentication.',
    icon: 'Cloud',
    tags: ['PostgreSQL', 'Auth', 'Real-Time', 'BaaS']
  },

  // Tools
  {
    name: 'VS Code',
    category: 'tools',
    proficiency: 92,
    experienceLevel: 'Proficient',
    description: 'Primary IDE for web and software development, customized with linters, debuggers, snippets, and Git tooling.',
    icon: 'Laptop',
    tags: ['IDE', 'Debugging', 'Extensions', 'Productivity']
  },
  {
    name: 'Git',
    category: 'tools',
    proficiency: 85,
    experienceLevel: 'Proficient',
    description: 'Distributed version control, branch management, merge conflict resolution, commit hygiene, and collaboration.',
    icon: 'GitBranch',
    tags: ['Version Control', 'Branching', 'Merging', 'CLI']
  },
  {
    name: 'GitHub',
    category: 'tools',
    proficiency: 88,
    experienceLevel: 'Proficient',
    description: 'Repository hosting, collaboration, pull requests, issue tracking, and portfolio project presentation.',
    icon: 'Github',
    tags: ['Repositories', 'Collaboration', 'Open Source', 'Releases']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'movie-ticket-booking',
    title: 'Movie Ticket Booking Website',
    subtitle: 'Interactive Cinema Ticketing & Seat Selection Platform',
    category: 'Web Application',
    description: 'A complete movie reservation platform allowing users to explore trending films, select preferred dates & showtimes, pick theater seats in real-time with visual categories (Silver, Gold, VIP Recliner), add concessions, and receive an instant digital booking confirmation pass.',
    problemStatement: 'Cinema enthusiasts frequently encounter clunky booking experiences with confusing seat maps and sluggish load times.',
    solution: 'Engineered a lightweight, visual theater layout engine with immediate seat state toggling, automatic subtotal updates, and crisp voucher ticket generation.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'SQL', 'Supabase'],
    keyFeatures: [
      'Interactive visual seat matrix with live availability and row tiers (Silver, Gold, VIP)',
      'Dynamic movie selection with synopsis, duration, age rating, and showtimes',
      'Instant pricing calculator supporting combo snacks and concession add-ons',
      'Downloadable digital cinema ticket voucher with unique booking ID & QR code simulator',
      'Mobile-responsive layout optimized for seamless touch-based seat picking'
    ],
    colorGradient: 'from-amber-500 to-rose-600',
    stats: [
      { label: 'Theater Tiers', value: '3 Classes' },
      { label: 'Seat Layout', value: 'Real-time Matrix' },
      { label: 'Confirmation', value: 'Instant Pass' }
    ],
    demoType: 'movie-ticket'
  },
  {
    id: 'ipl-ticket-booking',
    title: 'IPL Ticket Booking Website',
    subtitle: 'Indian Premier League Match Day Ticketing & Stadium Stand Selector',
    category: 'Sports & Entertainment Portal',
    description: 'A premier ticketing portal tailored for cricket fans to book IPL match tickets across major stadiums in India. Features team fixture schedules, stadium stand selector (Pavilion, East/West Stands, VIP Corporate Box), real-time ticket quantity pricing, and official match-day digital badges.',
    problemStatement: 'High-demand sporting matches demand intuitive fixture navigation and transparent stand-level pricing without cumbersome checkouts.',
    solution: 'Designed a stadium-themed UI with team color schemes (CSK, MI, RCB, KKR), match fixture filters, interactive stand selector, and instant e-ticket generation.',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'MySQL', 'Web UI'],
    keyFeatures: [
      'Match fixture calendar featuring iconic rivalries (CSK vs MI, RCB vs KKR, etc.)',
      'Stadium stand zone selector (Pavilion, North Stand, Upper Tier, VIP Lounge)',
      'Dynamic ticket counter with bundle discounts and convenience fee calculation',
      'Match day safety guidelines & gate entry route information',
      'Official IPL stadium match e-pass with spectator name and security barcode'
    ],
    colorGradient: 'from-blue-600 to-indigo-700',
    stats: [
      { label: 'IPL Teams', value: '10 Franchises' },
      { label: 'Stadium Stands', value: '4 Zones' },
      { label: 'Ticket Types', value: 'Instant E-Pass' }
    ],
    demoType: 'ipl-ticket'
  },
  {
    id: 'online-assignment-submission',
    title: 'Online Assignment Submission System',
    subtitle: 'Academic Workflow & Coursework Evaluation Portal',
    category: 'Education & Productivity System',
    description: 'A streamlined academic portal facilitating smooth coursework distribution and submission between university students and faculty. Features assignment deadlines with visual countdowns, drag-and-drop file upload simulator, status tracking (Submitted, In-Review, Graded), and instructor grading feedback cards.',
    problemStatement: 'Students often miss homework deadlines due to scattered email threads and lack of centralized submission tracking.',
    solution: 'Built a clean dual-role dashboard where students can upload assignments before deadlines and review grade rubrics, while instructors can monitor class submissions.',
    technologies: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'SQL'],
    keyFeatures: [
      'Dual perspective switcher: Student Portal and Instructor Review Mode',
      'Active coursework cards with course codes, submission deadlines, and priority tags',
      'Interactive file attachment simulator with upload progress and file validation',
      'Automated submission timestamping and anti-late submission countdown timers',
      'Detailed grading card with marks breakdown, instructor feedback notes, and grade status'
    ],
    colorGradient: 'from-emerald-500 to-teal-700',
    stats: [
      { label: 'Course Tracks', value: 'CSE Core' },
      { label: 'Upload Modes', value: 'Code / PDF' },
      { label: 'Grading Status', value: 'Automated Log' }
    ],
    demoType: 'assignment-submission'
  }
];

export const LEARNING_GOALS: LearningGoal[] = [
  {
    id: 'javascript-deep-dive',
    title: 'Advanced JavaScript (ES6+ & Beyond)',
    category: 'Core Language',
    status: 'In Progress',
    progress: 75,
    description: 'Mastering execution contexts, closures, prototypes, event loops, async patterns, and modern modular architecture.',
    milestones: [
      { title: 'Closures & Scope Chain Mastery', completed: true },
      { title: 'Asynchronous Event Loop & Microtasks', completed: true },
      { title: 'Object-Oriented & Functional JS Paradigms', completed: true },
      { title: 'Custom Polyfills & Under-the-hood Execution', completed: false }
    ],
    keyTopics: ['Event Loop', 'Closures', 'Promises', 'Prototypes', 'Web APIs']
  },
  {
    id: 'fullstack-web-dev',
    title: 'Modern Web Development & React Ecosystem',
    category: 'Frontend & Architecture',
    status: 'In Progress',
    progress: 70,
    description: 'Building production-grade client applications with React, Tailwind CSS, TypeScript, and state management.',
    milestones: [
      { title: 'Component Lifecycle & Custom Hooks', completed: true },
      { title: 'TypeScript typing for Web Applications', completed: true },
      { title: 'Routing & Multi-page SPA Navigation', completed: true },
      { title: 'Performance Optimization & Memoization', completed: false }
    ],
    keyTopics: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Custom Hooks']
  },
  {
    id: 'backend-databases',
    title: 'Backend Engineering & Relational Databases',
    category: 'Server & Systems',
    status: 'In Progress',
    progress: 65,
    description: 'Deepening knowledge of RESTful API development, SQL query optimization, database schemas, and server-side logic in Python/Node.',
    milestones: [
      { title: 'Complex SQL queries and relational normalization', completed: true },
      { title: 'RESTful API contracts and CRUD endpoints', completed: true },
      { title: 'Authentication & Session Handling', completed: false },
      { title: 'Database Indexing & Query Profiling', completed: false }
    ],
    keyTopics: ['MySQL', 'Supabase / Postgres', 'Python APIs', 'Database Indexing']
  },
  {
    id: 'software-engineering',
    title: 'Software Engineering Best Practices',
    category: 'Engineering Principles',
    status: 'Up Next',
    progress: 50,
    description: 'Clean code architecture, unit testing, Git collaborative workflows, CI/CD fundamentals, and system design basics.',
    milestones: [
      { title: 'Git branch workflows and version control', completed: true },
      { title: 'Modular code structuring & clean naming', completed: true },
      { title: 'Unit testing and debugging practices', completed: false },
      { title: 'Foundational System Design Concepts', completed: false }
    ],
    keyTopics: ['Git / GitHub', 'Clean Code', 'Debugging', 'System Design']
  }
];
