export const portfolio = {
  name: 'Suresh Panuganti',
  shortName: 'Suresh',
  title: 'Angular Developer | Full Stack Developer (Angular + Node.js/NestJS)',
  location: 'Hyderabad, India',
  email: 'panugantisuresh09@gmail.com',
  phone: '9515144754',
  experienceYears: '3+',
  intro:
    'I build enterprise web applications with Angular as my primary expertise, alongside backend work in Node.js and NestJS.',
  about:
    'Full Stack Developer with 3+ years of experience building enterprise web applications. Since September 2023, I have worked as a Software Engineer (UI / Angular Developer) at MPART Technologies, developing sales and purchase applications for the Auto, Moto and Marine domains. Angular is my primary expertise, with backend experience in Node.js and NestJS.',
  aboutDetails: [
    { label: 'Current role', value: 'Software Engineer (UI / Angular Developer)' },
    { label: 'Organization', value: 'MPART Technologies · Sep 2023 - Present' },
    { label: 'Application domains', value: 'Auto · Moto · Marine' },
  ],
  github: 'https://github.com/panugantisuresh09',
  linkedin: 'https://linkedin.com/in/suresh-panuganti-271898229',
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ],
  skills: [
    {
      category: 'Frontend',
      items: [
        'Angular 17/19',
        'TypeScript',
        'JavaScript',
        'RxJS',
        'NgRx',
        'Signals',
        'Angular Material',
        'Bootstrap',
        'HTML5',
        'CSS3',
        'SCSS',
        'Reactive Forms',
        'Lazy Loading',
        'SSR',
      ],
    },
    {
      category: 'Backend',
      items: ['Node.js', 'NestJS', 'Express.js', 'REST APIs', 'JWT Authentication'],
    },
    {
      category: 'Tools',
      items: ['Git', 'GitHub', 'GitLab', 'Postman', 'VS Code', 'Jira', 'Figma', 'Vitest'],
    },
  ],
  experience: [
    {
      kind: 'work',
      role: 'Software Engineer (UI / Angular Developer)',
      organization: 'MPART Technologies',
      location: 'Hyderabad',
      period: 'Sep 2023 - Present',
      details: [
        'Develop enterprise sales and purchase applications for the Auto, Moto and Marine domains.',
        'Build reusable components, integrate REST APIs, and manage state with NgRx.',
        'Optimize application performance.',
      ],
    },
    {
      kind: 'work',
      role: 'Software Intern Trainee',
      organization: 'TeizoSoft Private Limited',
      location: '',
      period: 'Sep 2022 - Feb 2023',
      details: ['Contributed to development tasks using Git workflows and code reviews.'],
    },
    {
      kind: 'education',
      role: 'B.Tech, Mechanical Engineering',
      organization: 'JNTU College of Engineering Manthani',
      location: '',
      period: '2019 - 2023',
      details: [],
    },
  ],
  projects: [
    {
      name: 'NexCart Commerce & Sales Management Platform',
      stack: 'Angular 22 · NgRx · Signals · NestJS',
      details: [
        'Dashboard, Vendors, Catalog, Orders and Finance modules.',
        'Role-based access and commission and payout calculation.',
        'CSV exports and Commerce Assistant chatbot.',
      ],
      links: [
        { label: 'Frontend', url: 'https://github.com/panugantisuresh09/webapplication' },
        { label: 'Backend', url: 'https://github.com/panugantisuresh09/nestjs-application' },
      ],
    },
    {
      name: 'Enterprise Sales and Purchase Platform',
      stack: 'Angular 19 · NgRx · RxJS · Angular Material',
      details: ['Multi-domain UI with validated reactive forms.'],
      links: [],
    },
    {
      name: 'Angular E-Kart',
      stack: 'Angular 16',
      details: ['Product listing with search and filtering.'],
      links: [{ label: 'View code', url: 'https://github.com/panugantisuresh09/Angular-project' }],
    },
  ],
} as const;
