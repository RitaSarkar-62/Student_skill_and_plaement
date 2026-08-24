export const initialStudentProfile = {
  id: 'std_101',
  name: 'Alex Johnson',
  email: 'alex.johnson@apextech.edu',
  phone: '+91 98765 43210',
  rollNumber: '21CS042',
  department: 'Computer Science & Engineering',
  college: 'Apex Institute of Technology',
  graduationYear: '2026',
  cgpa: '8.92',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  bio: 'Passionate full-stack developer and problem solver. Enjoys building high-performance web apps with modern technologies and exploring distributed systems.',
  location: 'Bengaluru, India',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  portfolio: 'https://alexjohnson.dev',
  resumeName: 'Alex_Johnson_Resume_2026.pdf',
  profileCompleted: 92
};

export const initialSkills = [
  { id: 'sk_1', name: 'React.js', category: 'Frontend', level: 'Advanced', proficiency: 90, verified: true },
  { id: 'sk_2', name: 'JavaScript (ES6+)', category: 'Frontend', level: 'Advanced', proficiency: 95, verified: true },
  { id: 'sk_3', name: 'Node.js & Express', category: 'Backend', level: 'Intermediate', proficiency: 82, verified: true },
  { id: 'sk_4', name: 'Data Structures & Algorithms', category: 'Core CS', level: 'Advanced', proficiency: 88, verified: true },
  { id: 'sk_5', name: 'MongoDB & SQL', category: 'Database', level: 'Intermediate', proficiency: 78, verified: false },
  { id: 'sk_6', name: 'Git & GitHub', category: 'Tools', level: 'Advanced', proficiency: 92, verified: true },
  { id: 'sk_7', name: 'Tailwind & Modern CSS', category: 'Frontend', level: 'Advanced', proficiency: 85, verified: false },
  { id: 'sk_8', name: 'Docker & CI/CD', category: 'DevOps', level: 'Beginner', proficiency: 55, verified: false },
  { id: 'sk_9', name: 'REST APIs & GraphQL', category: 'Backend', level: 'Intermediate', proficiency: 80, verified: true },
  { id: 'sk_10', name: 'Problem Solving & Teamwork', category: 'Soft Skills', level: 'Advanced', proficiency: 95, verified: true }
];

export const initialProjects = [
  {
    id: 'proj_1',
    title: 'SkillSync - Peer Learning Platform',
    description: 'A collaborative real-time web application connecting students for peer-to-peer mock interviews, code reviews, and live whiteboard collaboration.',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'WebRTC'],
    github: 'https://github.com/example/skillsync',
    demo: 'https://skillsync.demo.app',
    stars: 48,
    featured: true,
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'proj_2',
    title: 'AlgoVisualizer 3D',
    description: 'Interactive 3D algorithm visualization suite for sorting, pathfinding, and binary tree traversals with audio-visual cues.',
    tags: ['JavaScript', 'Three.js', 'React', 'CSS3'],
    github: 'https://github.com/example/algovisualizer',
    demo: 'https://algovis.demo.app',
    stars: 124,
    featured: true,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'proj_3',
    title: 'Smart Campus Event Hub',
    description: 'College event discovery and ticketing platform featuring QR code ticket scanning, RSVP analytics, and push notifications for students.',
    tags: ['React', 'Express.js', 'PostgreSQL', 'Tailwind'],
    github: 'https://github.com/example/campushub',
    demo: 'https://campushub.demo.app',
    stars: 32,
    featured: false,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'proj_4',
    title: 'Cloud Notes & Markdown Editor',
    description: 'High performance offline-first Markdown notes editor with synchronized cloud backups, tags, full-text search, and PDF export.',
    tags: ['React', 'IndexedDB', 'Vite', 'Node.js'],
    github: 'https://github.com/example/cloudnotes',
    demo: 'https://notes.demo.app',
    stars: 19,
    featured: false,
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80'
  }
];

export const initialJobs = [
  {
    id: 'job_1',
    title: 'Software Development Engineer (Frontend)',
    company: 'Stripe',
    logo: '💳',
    location: 'Bengaluru (Hybrid)',
    type: 'Full-Time',
    salary: '₹22 - 28 LPA',
    minCgpa: 7.5,
    eligibleBranches: ['CSE', 'IT', 'ECE'],
    deadline: '2026-09-15',
    postedDaysAgo: 2,
    description: 'Join our merchant checkout and payment UI engineering team to build ultra-reliable, highly accessible web experiences used by millions worldwide.',
    requirements: [
      'Strong fundamentals in React, JavaScript/TypeScript, HTML/CSS',
      'Understanding of component architecture and modern state management',
      'Solid problem solving and Data Structures knowledge',
      'Minimum CGPA of 7.5 with no active backlogs'
    ],
    skillsRequired: ['React', 'JavaScript', 'TypeScript', 'HTML/CSS', 'System Design'],
    openings: 4,
    applicants: 138
  },
  {
    id: 'job_2',
    title: 'Backend Engineering Intern',
    company: 'Microsoft',
    logo: '💻',
    location: 'Hyderabad (On-site)',
    type: 'Internship',
    salary: '₹75,000 / month',
    minCgpa: 8.0,
    eligibleBranches: ['CSE', 'IT', 'AI & DS'],
    deadline: '2026-09-20',
    postedDaysAgo: 1,
    description: 'Work with the Azure Cloud Developer Experiences team to architect scalable APIs, optimize microservices, and design high-throughput database layers.',
    requirements: [
      'Proficiency in Node.js, C#, Java, or Python',
      'Knowledge of RESTful APIs, database design, and asynchronous programming',
      'Familiarity with cloud concepts and containerization (Docker) is a plus',
      'Minimum CGPA of 8.0'
    ],
    skillsRequired: ['Node.js', 'Express', 'MongoDB', 'SQL', 'Docker'],
    openings: 8,
    applicants: 245
  },
  {
    id: 'job_3',
    title: 'Full Stack Web Developer',
    company: 'Atlassian',
    logo: '🚀',
    location: 'Remote (India)',
    type: 'Full-Time',
    salary: '₹26 - 32 LPA',
    minCgpa: 7.0,
    eligibleBranches: ['All Engineering Branches'],
    deadline: '2026-09-28',
    postedDaysAgo: 4,
    description: 'Build mission-critical collaboration tools like Jira and Confluence. You will design, build, and deploy end-to-end full stack web features.',
    requirements: [
      'Strong experience with modern React and Node.js or Java',
      'Hands-on knowledge of relational and NoSQL databases',
      'Passion for automated testing and CI/CD pipelines',
      'Good communication and collaborative problem solving skills'
    ],
    skillsRequired: ['React', 'Node.js', 'PostgreSQL', 'Git', 'REST APIs'],
    openings: 6,
    applicants: 312
  },
  {
    id: 'job_4',
    title: 'Graduate Data & ML Engineer',
    company: 'Amazon',
    logo: '📦',
    location: 'Bengaluru (On-site)',
    type: 'Full-Time',
    salary: '₹24 - 30 LPA',
    minCgpa: 8.0,
    eligibleBranches: ['CSE', 'IT', 'AI & DS', 'ECE'],
    deadline: '2026-10-05',
    postedDaysAgo: 6,
    description: 'Develop data pipelines, implement machine learning models, and build predictive intelligence tools for Amazon Customer Fulfillment systems.',
    requirements: [
      'Strong grasp of Python, SQL, and data analysis packages (Pandas, NumPy)',
      'Fundamentals of Machine Learning and algorithms',
      'Experience with big data frameworks or cloud data warehouses is advantageous',
      'Minimum CGPA of 8.0'
    ],
    skillsRequired: ['Python', 'SQL', 'Machine Learning', 'Data Structures'],
    openings: 5,
    applicants: 190
  },
  {
    id: 'job_5',
    title: 'Product Design & Frontend Intern',
    company: 'CRED',
    logo: '💎',
    location: 'Bengaluru (Hybrid)',
    type: 'Internship',
    salary: '₹50,000 / month',
    minCgpa: 6.5,
    eligibleBranches: ['All Branches'],
    deadline: '2026-09-30',
    postedDaysAgo: 3,
    description: 'Craft mesmerizing mobile-web animations, sleek design systems, and micro-interactions for millions of members.',
    requirements: [
      'Strong intuition for modern UX, typography, motion design, and CSS',
      'Proficiency in React and modern JavaScript',
      'Portfolio showcasing creative UI design or interactive web apps'
    ],
    skillsRequired: ['React', 'CSS3', 'Figma', 'UI/UX Design', 'JavaScript'],
    openings: 3,
    applicants: 88
  },
  {
    id: 'job_6',
    title: 'Associate Cloud Solutions Engineer',
    company: 'Google Cloud',
    logo: '☁️',
    location: 'Gurugram (Hybrid)',
    type: 'Full-Time',
    salary: '₹28 - 34 LPA',
    minCgpa: 7.8,
    eligibleBranches: ['CSE', 'IT', 'ECE', 'EE'],
    deadline: '2026-10-10',
    postedDaysAgo: 5,
    description: 'Help enterprise clients build scalable cloud architectures on Google Cloud Platform. Solve complex distributed computing challenges.',
    requirements: [
      'Understanding of networking, Linux/Unix, and cloud fundamentals',
      'Programming capability in Python, Go, or JavaScript',
      'Strong presentation and client-facing communication skills'
    ],
    skillsRequired: ['Cloud Computing', 'Linux', 'Python', 'Networking', 'Docker'],
    openings: 4,
    applicants: 420
  }
];

export const initialApplications = [
  {
    id: 'app_1',
    jobId: 'job_1',
    jobTitle: 'Software Development Engineer (Frontend)',
    company: 'Stripe',
    location: 'Bengaluru (Hybrid)',
    appliedDate: '2026-08-18',
    status: 'Shortlisted',
    statusColor: 'primary',
    stage: 'Technical Round 1 Scheduled',
    interviewDate: '2026-08-28, 11:00 AM IST',
    notes: 'Resume passed initial screening. Prepare React state management and Live Coding.'
  },
  {
    id: 'app_2',
    jobId: 'job_2',
    jobTitle: 'Backend Engineering Intern',
    company: 'Microsoft',
    location: 'Hyderabad (On-site)',
    appliedDate: '2026-08-20',
    status: 'Interview Scheduled',
    statusColor: 'info',
    stage: 'System Design & DSA Round',
    interviewDate: '2026-08-30, 02:30 PM IST',
    notes: 'Meeting link sent via email. Review Node.js concurrency & Tree algorithms.'
  },
  {
    id: 'app_3',
    jobId: 'job_3',
    jobTitle: 'Full Stack Web Developer',
    company: 'Atlassian',
    location: 'Remote (India)',
    appliedDate: '2026-08-21',
    status: 'Under Review',
    statusColor: 'warning',
    stage: 'Profile Screening by Hiring Team',
    interviewDate: null,
    notes: 'Application received. Expected update within 3 business days.'
  },
  {
    id: 'app_4',
    jobId: 'job_5',
    jobTitle: 'Product Design & Frontend Intern',
    company: 'CRED',
    location: 'Bengaluru (Hybrid)',
    appliedDate: '2026-08-15',
    status: 'Offer Extended',
    statusColor: 'success',
    stage: 'Final Offer Letter Issued',
    interviewDate: null,
    notes: 'Congratulations! Offer letter sent. Please accept before 2026-09-01.'
  }
];

export const portalStats = {
  totalJobs: 64,
  activeDrives: 18,
  placedStudents: 420,
  highestPackage: '₹48 LPA',
  avgPackage: '₹14.2 LPA',
  partnerCompanies: 120
};
