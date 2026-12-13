// ============================================================
//  Portfolio Data – Mebit Dereje
//  Edit this file to update all website content in one place.
// ============================================================

export const personalInfo = {
  name: 'Mebit Dereje',
  firstName: 'Mebit',
  lastName: 'Dereje',
  title: 'Full Stack Developer',
  titles: [
    'Software Developer',
    'Full Stack Developer',
    'React Developer',
    'Node.js Engineer',
    'Mobile Developer',
    'Problem Solver',
  ],
  email: 'mebitdereje@gmail.com',
  phone: '+251 900 000 000',
  location: 'Addis Ababa, Ethiopia',
  github: 'https://github.com/mebitdereje',
  linkedin: 'https://linkedin.com/in/mebitdereje',
  twitter: 'https://twitter.com/mebitdereje',
  resumeUrl: '/resume/Mebit_Dereje_Resume.pdf',
  profileImage: '/m.jpg',
  about: `I'm a passionate Full Stack Developer based in Addis Ababa, Ethiopia, with a strong foundation in building scalable web and mobile applications. I thrive on turning complex problems into elegant, efficient solutions that deliver real value to users.

With experience across the entire development stack — from crafting pixel-perfect React interfaces to architecting robust Node.js back-ends and deploying cloud infrastructure — I bring a holistic engineering mindset to every project.

I believe great software is both technically sound and human-centered. Whether I'm optimising a database query, animating a UI component, or setting up a CI/CD pipeline, I care deeply about code quality, performance, and developer experience.

Outside of work I contribute to open-source projects, mentor junior developers, and explore the latest in AI-assisted development tools.`,
};

// ---- Skills ----------------------------------------------------------------

export const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend Development',
    icon: 'Monitor',
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'React.js',     icon: 'SiReact',      level: 95 },
      { name: 'Next.js',      icon: 'SiNextdotjs',  level: 88 },
      { name: 'TypeScript',   icon: 'SiTypescript',  level: 85 },
      { name: 'Tailwind CSS', icon: 'SiTailwindcss', level: 92 },
      { name: 'HTML5 / CSS3', icon: 'SiHtml5',       level: 97 },
      { name: 'Redux',        icon: 'SiRedux',       level: 80 },
      { name: 'Framer Motion',icon: 'SiFramer',      level: 75 },
      { name: 'Vue.js',       icon: 'SiVuedotjs',   level: 65 },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    icon: 'Server',
    color: 'from-green-500 to-emerald-500',
    skills: [
      { name: 'Node.js',     icon: 'SiNodedotjs',  level: 90 },
      { name: 'Express.js',  icon: 'SiExpress',    level: 88 },
      { name: 'NestJS',      icon: 'SiNestjs',     level: 75 },
      { name: 'REST APIs',   icon: 'SiOpenapi',    level: 93 },
      { name: 'GraphQL',     icon: 'SiGraphql',    level: 70 },
      { name: 'JWT / Auth',  icon: 'SiJsonwebtokens', level: 85 },
      { name: 'Socket.io',   icon: 'SiSocketdotio', level: 72 },
    ],
  },
  {
    id: 'database',
    label: 'Database Management',
    icon: 'Database',
    color: 'from-orange-500 to-amber-500',
    skills: [
      { name: 'PostgreSQL',  icon: 'SiPostgresql', level: 85 },
      { name: 'MongoDB',     icon: 'SiMongodb',    level: 88 },
      { name: 'MySQL',       icon: 'SiMysql',      level: 80 },
      { name: 'Redis',       icon: 'SiRedis',      level: 72 },
      { name: 'Prisma ORM',  icon: 'SiPrisma',     level: 78 },
      { name: 'Firebase',    icon: 'SiFirebase',   level: 76 },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile Development',
    icon: 'Smartphone',
    color: 'from-pink-500 to-rose-500',
    skills: [
      { name: 'React Native', icon: 'SiReact',       level: 82 },
      { name: 'Expo',         icon: 'SiExpo',        level: 80 },
      { name: 'Flutter',      icon: 'SiFlutter',     level: 55 },
      { name: 'Android (Java)', icon: 'SiAndroid',   level: 60 },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Cloud',
    icon: 'Cloud',
    color: 'from-violet-500 to-purple-500',
    skills: [
      { name: 'Docker',         icon: 'SiDocker',         level: 80 },
      { name: 'AWS',            icon: 'SiAmazonwebservices', level: 65 },
      { name: 'GitHub Actions', icon: 'SiGithubactions',   level: 82 },
      { name: 'Vercel',         icon: 'SiVercel',          level: 90 },
      { name: 'Nginx',          icon: 'SiNginx',           level: 70 },
      { name: 'Linux',          icon: 'SiLinux',           level: 75 },
    ],
  },
  {
    id: 'languages',
    label: 'Programming Languages',
    icon: 'Code2',
    color: 'from-cyan-500 to-sky-500',
    skills: [
      { name: 'JavaScript', icon: 'SiJavascript', level: 95 },
      { name: 'TypeScript', icon: 'SiTypescript',  level: 85 },
      { name: 'Python',     icon: 'SiPython',      level: 78 },
      { name: 'Java',       icon: 'SiJava',        level: 65 },
      { name: 'C++',        icon: 'SiCplusplus',   level: 55 },
      { name: 'Dart',       icon: 'SiDart',        level: 55 },
    ],
  },
  {
    id: 'tools',
    label: 'Development Tools',
    icon: 'Wrench',
    color: 'from-slate-400 to-slate-500',
    skills: [
      { name: 'Git / GitHub', icon: 'SiGit',       level: 92 },
      { name: 'VS Code',      icon: 'SiVisualstudiocode', level: 95 },
      { name: 'Postman',      icon: 'SiPostman',   level: 88 },
      { name: 'Figma',        icon: 'SiFigma',     level: 70 },
      { name: 'Jira',         icon: 'SiJira',      level: 75 },
      { name: 'Webpack',      icon: 'SiWebpack',   level: 72 },
    ],
  },
];

// ---- Experience ------------------------------------------------------------

export const experiences = [
  {
    id: 1,
    company: 'TechBridge Solutions',
    logo: null,
    role: 'Senior Full Stack Developer',
    type: 'Full-time',
    period: 'Jan 2023 – Present',
    duration: '2+ years',
    location: 'Addis Ababa, Ethiopia (Hybrid)',
    description:
      'Lead engineer on a fintech platform serving 50,000+ users across East Africa. Architected microservices migration, reduced API response times by 60%, and mentored a team of 4 junior developers.',
    responsibilities: [
      'Designed and built RESTful APIs serving 500K+ daily requests with Node.js and Express',
      'Migrated monolithic application to microservices, cutting deployment time by 70%',
      'Built real-time dashboards and analytics features with React and WebSocket',
      'Established CI/CD pipelines using GitHub Actions and Docker',
      'Led code reviews and technical interviews, growing the engineering team',
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'Redis', 'GraphQL'],
    achievements: [
      'Reduced page load time from 4.2s to 0.8s through code-splitting and caching',
      'Platform scaled from 5K to 50K users without infrastructure bottlenecks',
      'Zero critical production incidents in 18 months of on-call rotation',
    ],
    color: 'from-primary-500 to-accent-cyan',
  },
  {
    id: 2,
    company: 'Innovate Africa Tech',
    logo: null,
    role: 'Full Stack Developer',
    type: 'Full-time',
    period: 'Jun 2021 – Dec 2022',
    duration: '1.5 years',
    location: 'Addis Ababa, Ethiopia (On-site)',
    description:
      'Developed an e-commerce and logistics platform for local SMEs, implementing payment integrations and real-time tracking features.',
    responsibilities: [
      'Built end-to-end e-commerce features from product catalogues to checkout flows',
      'Integrated Chapa and Telebirr payment gateways',
      'Developed a real-time order-tracking system using Socket.io',
      'Optimised database queries, reducing average query time by 45%',
      'Created a mobile-first PWA that boosted mobile conversion by 35%',
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
    achievements: [
      'Shipped 3 major product releases on time and within scope',
      'Increased checkout conversion rate by 28% through UX improvements',
      'Mobile users grew from 20% to 55% of total traffic after PWA launch',
    ],
    color: 'from-accent-violet to-pink-500',
  },
  {
    id: 3,
    company: 'Digital Lab Ethiopia',
    logo: null,
    role: 'Junior Frontend Developer',
    type: 'Full-time',
    period: 'Feb 2020 – May 2021',
    duration: '1.3 years',
    location: 'Addis Ababa, Ethiopia (On-site)',
    description:
      'Joined as a junior developer building government and NGO web portals, gaining hands-on experience in React and responsive design.',
    responsibilities: [
      'Developed responsive UI components for government health reporting dashboards',
      'Collaborated with UX designers to implement pixel-perfect designs from Figma',
      'Wrote unit and integration tests, achieving 80% test coverage',
      'Participated in Agile sprints and daily stand-ups',
    ],
    technologies: ['React', 'JavaScript', 'CSS3', 'REST APIs', 'Git', 'Jest'],
    achievements: [
      'Independently delivered a reusable component library used across 5 projects',
      'Received "Best Newcomer" award in annual company review',
    ],
    color: 'from-accent-emerald to-teal-400',
  },
  {
    id: 4,
    company: 'Freelance / Contract',
    logo: null,
    role: 'Full Stack Developer',
    type: 'Freelance',
    period: '2019 – Present',
    duration: 'Ongoing',
    location: 'Remote',
    description:
      'Delivered custom web and mobile solutions for startups and small businesses worldwide, managing full project lifecycles from requirements to deployment.',
    responsibilities: [
      'Consulted on architecture and technology selection for early-stage startups',
      'Built custom CMS platforms, booking systems, and SaaS tools',
      'Provided ongoing maintenance and performance optimisation',
    ],
    technologies: ['React', 'React Native', 'Node.js', 'PostgreSQL', 'Firebase', 'Vercel'],
    achievements: [
      '20+ successful projects delivered across 8 countries',
      '100% client satisfaction rate on Upwork (Top Rated)',
    ],
    color: 'from-amber-400 to-orange-500',
  },
];

// ---- Projects --------------------------------------------------------------

export const projects = [
  {
    id: 1,
    title: 'FinTrack – Personal Finance Manager',
    description:
      'A full-stack personal finance application with real-time expense tracking, budget alerts, analytics dashboards, and AI-powered spending insights.',
    longDescription:
      'Built for professionals who want complete visibility over their finances. Features include multi-currency support, recurring transaction detection, and exportable reports.',
    image: null,
    tags: ['React', 'Node.js', 'PostgreSQL', 'Chart.js', 'JWT', 'Tailwind'],
    category: 'Web App',
    github: 'https://github.com/mebitdereje/fintrack',
    live: 'https://fintrack-demo.vercel.app',
    featured: true,
    status: 'Live',
    stars: 128,
    color: 'from-green-400 to-emerald-600',
  },
  {
    id: 2,
    title: 'ShopEthio – E-Commerce Platform',
    description:
      'Multi-vendor marketplace with Chapa & Telebirr payment integration, real-time order tracking, and an admin analytics dashboard.',
    longDescription:
      'Designed to help Ethiopian SMEs sell online. Supports 50+ concurrent vendors with isolated storefronts and a shared logistics network.',
    image: null,
    tags: ['Next.js', 'Node.js', 'MongoDB', 'Socket.io', 'Stripe', 'AWS'],
    category: 'Web App',
    github: 'https://github.com/mebitdereje/shopethio',
    live: 'https://shopethio.vercel.app',
    featured: true,
    status: 'Live',
    stars: 95,
    color: 'from-orange-400 to-red-500',
  },
  {
    id: 3,
    title: 'TaskFlow – Project Management App',
    description:
      'Kanban-style project management tool with real-time collaboration, drag-and-drop boards, team chat, and time tracking.',
    image: null,
    tags: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Socket.io', 'Redis'],
    category: 'Web App',
    github: 'https://github.com/mebitdereje/taskflow',
    live: 'https://taskflow-app.vercel.app',
    featured: true,
    status: 'Live',
    stars: 73,
    color: 'from-blue-400 to-indigo-600',
  },
  {
    id: 4,
    title: 'HealthConnect – Telemedicine App',
    description:
      'Mobile telemedicine platform connecting patients with doctors via video calls, with appointment scheduling and digital prescriptions.',
    image: null,
    tags: ['React Native', 'Expo', 'Node.js', 'Firebase', 'WebRTC'],
    category: 'Mobile App',
    github: 'https://github.com/mebitdereje/healthconnect',
    live: null,
    featured: true,
    status: 'In Development',
    stars: 44,
    color: 'from-pink-400 to-rose-600',
  },
  {
    id: 5,
    title: 'DevBlog – Developer Blogging Platform',
    description:
      'A Medium-inspired blogging platform for developers with Markdown support, code highlighting, and social features.',
    image: null,
    tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'MDX'],
    category: 'Web App',
    github: 'https://github.com/mebitdereje/devblog',
    live: 'https://devblog-md.vercel.app',
    featured: false,
    status: 'Live',
    stars: 61,
    color: 'from-violet-400 to-purple-600',
  },
  {
    id: 6,
    title: 'CryptoWatch – Crypto Dashboard',
    description:
      'Real-time cryptocurrency price tracker with portfolio management, price alerts, and historical chart analysis.',
    image: null,
    tags: ['React', 'TypeScript', 'WebSocket', 'Chart.js', 'Tailwind'],
    category: 'Web App',
    github: 'https://github.com/mebitdereje/cryptowatch',
    live: 'https://cryptowatch-eth.vercel.app',
    featured: false,
    status: 'Live',
    stars: 38,
    color: 'from-yellow-400 to-amber-600',
  },
];

// ---- Education -------------------------------------------------------------

export const education = [
  {
    id: 1,
    institution: 'Addis Ababa University',
    degree: 'Bachelor of Science in Information Technology ',
    field: 'Software Engineering',
    period: '2015 – 2019',
    gpa: '3.7 / 4.0',
    location: 'Addis Ababa, Ethiopia',
    description:
      'Graduated with Honours. Focus areas included software architecture, algorithms, distributed systems, and human–computer interaction.',
    achievements: [
      'Graduated with First Class Honours (GPA 3.7/4.0)',
      'Final-year capstone project awarded Best Engineering Project of 2019',
      'President of the Computer Science Club (2017–2019)',
      'Google Developer Student Club lead organiser',
    ],
    courses: ['Data Structures & Algorithms', 'Operating Systems', 'Database Systems', 'Software Architecture', 'Computer Networks'],
    color: 'from-primary-500 to-accent-cyan',
  },
  {
    id: 2,
    institution: 'freeCodeCamp',
    degree: 'Full Stack Web Development Certification',
    field: 'Web Development',
    period: '2019',
    location: 'Online',
    description:
      'Completed 1,800 hours of curriculum covering algorithms, data structures, frontend, backend, and APIs.',
    achievements: [
      'Completed 6 certification projects with live demos',
      'Finished top 5% of cohort by challenge completion speed',
    ],
    courses: ['Responsive Web Design', 'JavaScript Algorithms', 'Front End Libraries', 'APIs & Microservices'],
    color: 'from-accent-emerald to-teal-400',
  },
  {
    id: 3,
    institution: 'AWS Training',
    degree: 'AWS Certified Developer – Associate',
    field: 'Cloud Computing',
    period: '2022',
    location: 'Online',
    description:
      'Industry certification validating skills in AWS core services, security, and deployment best practices.',
    achievements: [
      'Scored 892/1000 on the certification exam',
      'Applied learnings to migrate a production system to AWS',
    ],
    courses: ['AWS Lambda', 'EC2 & ECS', 'RDS & DynamoDB', 'CloudFormation', 'IAM'],
    color: 'from-orange-400 to-amber-500',
  },
];

// ---- GitHub ----------------------------------------------------------------

export const githubData = {
  username: 'mebitdereje',
  profileUrl: 'https://github.com/mebitdereje',
  bio: 'Full Stack Developer | Building scalable apps | Open source contributor',
  stats: {
    publicRepos: 48,
    followers: 320,
    following: 85,
    stars: 512,
    commits: '1,200+',
    prs: 95,
    issues: 134,
    contributions: '1,400+',
  },
  topLanguages: [
    { name: 'JavaScript', percentage: 42, color: '#f1e05a' },
    { name: 'TypeScript', percentage: 28, color: '#3178c6' },
    { name: 'Python',     percentage: 14, color: '#3572A5' },
    { name: 'CSS',        percentage: 10, color: '#563d7c' },
    { name: 'Other',      percentage: 6,  color: '#6366f1' },
  ],
  featuredRepos: [
    {
      name: 'fintrack',
      description: 'Personal finance manager with AI insights',
      stars: 128,
      forks: 32,
      language: 'TypeScript',
      langColor: '#3178c6',
      url: 'https://github.com/mebitdereje/fintrack',
    },
    {
      name: 'shopethio',
      description: 'Multi-vendor e-commerce platform for Ethiopian SMEs',
      stars: 95,
      forks: 24,
      language: 'JavaScript',
      langColor: '#f1e05a',
      url: 'https://github.com/mebitdereje/shopethio',
    },
    {
      name: 'taskflow',
      description: 'Real-time Kanban project management tool',
      stars: 73,
      forks: 18,
      language: 'TypeScript',
      langColor: '#3178c6',
      url: 'https://github.com/mebitdereje/taskflow',
    },
    {
      name: 'react-ui-kit',
      description: 'Reusable React component library with Tailwind CSS',
      stars: 156,
      forks: 41,
      language: 'TypeScript',
      langColor: '#3178c6',
      url: 'https://github.com/mebitdereje/react-ui-kit',
    },
  ],
};

// ---- Social Links ----------------------------------------------------------

export const socialLinks = [
  { name: 'GitHub',   url: 'https://github.com/mebitdereje',          icon: 'Github' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/mebitdereje',     icon: 'Linkedin' },
  { name: 'Twitter',  url: 'https://twitter.com/mebitdereje',         icon: 'Twitter' },
  { name: 'Email',    url: 'mailto:mebitdereje@gmail.com',            icon: 'Mail' },
];

// ---- Navigation ------------------------------------------------------------

export const navLinks = [
  { label: 'Home',       href: '#hero' },
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Education',  href: '#education' },
  { label: 'GitHub',     href: '#github' },
  { label: 'Contact',    href: '#contact' },
];
