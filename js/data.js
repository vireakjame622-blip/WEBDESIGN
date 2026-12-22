/* ==========================================================================
   CareerConnect – Realistic Sample Dataset & State Persistence
   Context: Cambodian Universities & Tech Ecosystem
   ========================================================================== */

const STORAGE_KEY = 'careerconnect_state_v4';

const DEFAULT_DATA = {
  role: 'guest', // 'guest' | 'student' | 'company' | 'admin' | 'design-system'
  currentRoute: 'landing',
  selectedJobId: 'job-1',
  currentStudentId: 'stu-1',
  currentCompanyId: 'comp-1',

  // Filters for Find Jobs
  jobFilters: {
    search: '',
    category: 'All',
    location: 'All',
    jobType: 'All',
    experience: 'All',
    skill: ''
  },

  categories: [
    { id: 'cat-1', name: 'Software Engineering', icon: 'code', active: true, description: 'Frontend, Backend, Mobile & Full-Stack development' },
    { id: 'cat-2', name: 'Data Science & AI', icon: 'cpu', active: true, description: 'Machine Learning, Data Analytics & BI' },
    { id: 'cat-3', name: 'UI/UX & Product Design', icon: 'layout', active: true, description: 'Product Design, Figma Prototyping & User Research' },
    { id: 'cat-4', name: 'Cybersecurity', icon: 'shield', active: true, description: 'SOC Analysis, Penetration Testing & InfoSec' },
    { id: 'cat-5', name: 'Networking & Telecom', icon: 'wifi', active: true, description: 'Cloud Infrastructure, DevOps & Network Engineering' },
    { id: 'cat-6', name: 'Digital Business & E-Commerce', icon: 'briefcase', active: true, description: 'Digital Marketing, Product Ops & FinTech' }
  ],

  companies: [
    {
      id: 'comp-1',
      name: 'Wing Bank (Cambodia) Plc',
      initials: 'WB',
      logo: 'assets/logos/wingbank.png',
      color: '#16A34A',
      industry: 'FinTech & Digital Banking',
      location: 'Phnom Penh',
      size: '500+ Employees',
      website: 'https://wingbank.com.kh',
      verified: true,
      status: 'Active',
      description: 'Leading digital banking and financial technology provider in Cambodia, empowering millions with mobile payments and digital banking solutions.'
    },
    {
      id: 'comp-2',
      name: 'Pathmazing Inc.',
      initials: 'PM',
      logo: 'assets/logos/pathmazing.png',
      color: '#2563EB',
      industry: 'Software & Product Studio',
      location: 'Phnom Penh',
      size: '150–300 Employees',
      website: 'https://pathmazing.com',
      verified: true,
      status: 'Active',
      description: 'Award-winning Cambodian software engineering firm building enterprise platforms, mobile apps, and AI-enabled solutions for global clients.'
    },
    {
      id: 'comp-3',
      name: 'Smart Axiata',
      initials: 'SA',
      logo: 'assets/logos/smart.png',
      color: '#10B981',
      industry: 'Telecommunications & Digital Services',
      location: 'Phnom Penh',
      size: '1000+ Employees',
      website: 'https://smart.com.kh',
      verified: true,
      status: 'Active',
      description: 'Cambodia’s premier telecommunications and digital lifestyle company investing heavily in 5G, cloud, and university tech talent.'
    },
    {
      id: 'comp-4',
      name: 'ABA Bank Digital Lab',
      initials: 'AB',
      logo: 'assets/logos/ababank.png',
      color: '#0284C7',
      industry: 'Banking & FinTech',
      location: 'Phnom Penh',
      size: '500+ Employees',
      website: 'https://ababank.com',
      verified: true,
      status: 'Active',
      description: 'Digital innovation division driving ABA Mobile, API banking, cybersecurity, and data engineering across Cambodia.'
    },
    {
      id: 'comp-5',
      name: 'BookMeBus',
      initials: 'BM',
      logo: 'assets/logos/bookmebus.png',
      color: '#EA580C',
      industry: 'Travel Tech & E-Commerce',
      location: 'Phnom Penh (Hybrid)',
      size: '50–100 Employees',
      website: 'https://bookmebus.com',
      verified: true,
      status: 'Active',
      description: 'Cambodia’s leading online ticketing and mobility platform connecting travelers across Southeast Asia.'
    },
    {
      id: 'comp-6',
      name: 'Codingate Technology',
      initials: 'CG',
      logo: 'assets/logos/codingate.png',
      color: '#7C3AED',
      industry: 'Web & Mobile Solutions',
      location: 'Siem Reap / Remote',
      size: '30–60 Employees',
      website: 'https://codingate.com',
      verified: false,
      status: 'Pending',
      description: 'Social enterprise tech agency crafting digital platforms, branding, and e-commerce systems for local SMEs.'
    },
    {
      id: 'comp-7',
      name: 'ACLEDA Bank Plc.',
      initials: 'AC',
      logo: 'assets/logos/acleda.png',
      color: '#1B365D',
      industry: 'Banking & FinTech',
      location: 'Phnom Penh',
      size: '1000+ Employees',
      website: 'https://www.acledabank.com.kh',
      verified: true,
      status: 'Active',
      description: 'Cambodia’s largest commercial bank building ACLEDA Mobile, core banking platforms, and enterprise cybersecurity systems.'
    },
    {
      id: 'comp-8',
      name: 'Cellcard (CamGSM)',
      initials: 'CC',
      logo: 'assets/logos/cellcard.png',
      color: '#F59E0B',
      industry: 'Telecommunications & Digital',
      location: 'Phnom Penh',
      size: '500+ Employees',
      website: 'https://www.cellcard.com.kh',
      verified: true,
      status: 'Active',
      description: 'Cambodia’s homegrown mobile network operator investing in 5G networks, gaming ecosystems, cloud services, and data analytics.'
    },
    {
      id: 'comp-9',
      name: 'Metfone (Viettel Cambodia)',
      initials: 'MF',
      logo: 'assets/logos/metfone.png',
      color: '#DC2626',
      industry: 'Telecommunications & IT',
      location: 'Phnom Penh',
      size: '1000+ Employees',
      website: 'https://www.metfone.com.kh',
      verified: true,
      status: 'Active',
      description: 'Leading telecommunications and digital infrastructure provider delivering nationwide fiber, enterprise IT, and e-government platforms.'
    },
    {
      id: 'comp-10',
      name: 'EZECOM',
      initials: 'EZ',
      logo: 'assets/logos/ezecom.png',
      color: '#6D28D9',
      industry: 'ISP & Cloud Infrastructure',
      location: 'Phnom Penh',
      size: '200–500 Employees',
      website: 'https://www.ezecom.com.kh',
      verified: true,
      status: 'Active',
      description: 'Premier Cambodian internet service provider and cloud infrastructure partner specializing in enterprise connectivity, DevOps, and network security.'
    },
    {
      id: 'comp-11',
      name: 'Nham24',
      initials: 'N2',
      logo: 'assets/logos/nham24.png',
      color: '#0D9488',
      industry: 'Food & Delivery Tech',
      location: 'Phnom Penh',
      size: '150–300 Employees',
      website: 'https://nham24.com',
      verified: true,
      status: 'Active',
      description: 'Cambodia’s homegrown super-app team building high-scale mobile delivery, logistics, and e-commerce experiences.'
    },
    {
      id: 'comp-12',
      name: 'Slash',
      initials: 'SL',
      logo: 'assets/logos/slash.png',
      color: '#EA580C',
      industry: 'Software & Venture Studio',
      location: 'Phnom Penh (Hybrid)',
      size: '50–100 Employees',
      website: 'https://slash.co',
      verified: true,
      status: 'Active',
      description: 'Product engineering and venture studio co-building AI-powered web and mobile products with global startups and regional enterprises.'
    },
    {
      id: 'comp-13',
      name: 'Sabay Digital',
      initials: 'SB',
      logo: 'assets/logos/sabay.png',
      color: '#0284C7',
      industry: 'Digital Media & Gaming',
      location: 'Phnom Penh',
      size: '100–250 Employees',
      website: 'https://sabay.com',
      verified: true,
      status: 'Active',
      description: 'Cambodia’s pioneer digital entertainment, media, and online publishing platform serving millions of young Khmer readers and gamers.'
    },
    {
      id: 'comp-14',
      name: 'KOOMPI',
      initials: 'KP',
      logo: 'assets/logos/koompi.png',
      color: '#141619',
      industry: 'Hardware & Open-Source OS',
      location: 'Phnom Penh',
      size: '30–60 Employees',
      website: 'https://koompi.com',
      verified: true,
      status: 'Active',
      description: 'Cambodian open-source hardware and Linux OS builder empowering students and schools with affordable laptops and developer tools.'
    },
    {
      id: 'comp-15',
      name: 'Techo Startup Center',
      initials: 'TS',
      logo: 'assets/logos/techostartup.png',
      color: '#1D4ED8',
      industry: 'GovTech & Startup Hub',
      location: 'Phnom Penh',
      size: '50–100 Employees',
      website: 'https://techostartup.center',
      verified: true,
      status: 'Active',
      description: 'National startup accelerator and digital innovation center supporting Cambodian tech founders, GovTech engineering, and university talent.'
    },
    {
      id: 'comp-16',
      name: 'CamboTicket',
      initials: 'CT',
      logo: 'assets/logos/camboticket.png',
      color: '#1E40AF',
      industry: 'Travel Tech & E-Commerce',
      location: 'Phnom Penh',
      size: '30–60 Employees',
      website: 'https://www.camboticket.com',
      verified: true,
      status: 'Active',
      description: 'Online travel booking platform connecting travelers with bus, ferry, and private transfer operators across Cambodia, Thailand, and Vietnam.'
    }
  ],

  jobs: [
    {
      id: 'job-1',
      companyId: 'comp-1',
      title: 'Frontend Developer Intern (React / JavaScript)',
      category: 'Software Engineering',
      location: 'Phnom Penh',
      jobType: 'Internship',
      experienceLevel: 'Student / No Experience',
      salary: '$300 – $450 / month',
      postedDate: '2026-11-10',
      deadline: '2026-12-05',
      featured: true,
      status: 'Active',
      skills: ['HTML/CSS', 'JavaScript', 'React', 'Git', 'REST API'],
      description: 'Join Wing Bank’s Digital Channels squad to help build responsive, accessible web dashboards and customer onboarding flows used across Cambodia. Ideal for 3rd- or 4th-year Computer Science or Software Engineering students.',
      responsibilities: [
        'Build reusable UI components using React, HTML5, and modern CSS.',
        'Collaborate with UI/UX designers to translate Figma wireframes into pixel-accurate interfaces.',
        'Integrate frontend modules with Node.js / RESTful APIs.',
        'Participate in weekly sprint reviews and code quality walkthroughs.'
      ],
      qualifications: [
        'Currently pursuing a B.Sc. in Computer Science, Software Engineering, or related field at an accredited university.',
        'Solid understanding of HTML, CSS, ES6+ JavaScript, and responsive web design.',
        'Familiarity with Git version control and component-based UI.',
        'Strong problem-solving mindset and eagerness to learn in a fast-paced FinTech team.'
      ]
    },
    {
      id: 'job-2',
      companyId: 'comp-2',
      title: 'UI/UX Design Intern',
      category: 'UI/UX & Product Design',
      location: 'Phnom Penh',
      jobType: 'Internship',
      experienceLevel: 'Student / No Experience',
      salary: '$250 – $400 / month',
      postedDate: '2026-11-09',
      deadline: '2026-12-01',
      featured: true,
      status: 'Active',
      skills: ['Figma', 'Wireframing', 'Design Systems', 'User Research', 'Prototyping'],
      description: 'Work alongside senior product designers at Pathmazing to craft intuitive mobile and web experiences. You will conduct user interviews, design component libraries, and build interactive Figma prototypes.',
      responsibilities: [
        'Create user flows, wireframes, and high-fidelity mockups in Figma.',
        'Maintain and expand reusable design system tokens and components.',
        'Assist in usability testing sessions with local university students and users.',
        'Hand off annotated designs smoothly to frontend engineers.'
      ],
      qualifications: [
        'Portfolio or academic projects demonstrating Figma and UI/UX thinking.',
        'Understanding of typography, color contrast, spacing, and mobile-first design.',
        'Good communication skills in Khmer and English.'
      ]
    },
    {
      id: 'job-3',
      companyId: 'comp-3',
      title: 'Junior Data Science & Analytics Associate',
      category: 'Data Science & AI',
      location: 'Phnom Penh',
      jobType: 'Full-time',
      experienceLevel: 'Entry Level',
      salary: '$650 – $900 / month',
      postedDate: '2026-11-08',
      deadline: '2026-12-12',
      featured: true,
      status: 'Active',
      skills: ['Python', 'SQL', 'MySQL', 'Data Visualization', 'Machine Learning'],
      description: 'Help Smart Axiata turn telecom and digital service datasets into actionable insights. Ideal for graduating Data Science students who love SQL, Python, and predictive modeling.',
      responsibilities: [
        'Write optimized SQL queries to extract and clean customer usage metrics.',
        'Build dashboards and visual reports for product and marketing stakeholders.',
        'Assist senior data scientists in training churn-prediction models in Python.',
        'Document data pipelines and ensure data privacy compliance.'
      ],
      qualifications: [
        'Bachelor’s degree (or final-year student) in Data Science, Computer Science, or Statistics.',
        'Proficiency in Python (pandas, scikit-learn) and relational databases (MySQL / PostgreSQL).',
        'Experience presenting analytical findings clearly.'
      ]
    },
    {
      id: 'job-4',
      companyId: 'comp-4',
      title: 'Cybersecurity Operations (SOC) Intern',
      category: 'Cybersecurity',
      location: 'Phnom Penh',
      jobType: 'Internship',
      experienceLevel: 'Student / No Experience',
      salary: '$350 – $500 / month',
      postedDate: '2026-11-07',
      deadline: '2026-11-30',
      featured: true,
      status: 'Active',
      skills: ['Linux', 'Network Security', 'SIEM', 'TCP/IP', 'Python'],
      description: 'Gain hands-on exposure to enterprise security monitoring, threat detection, and vulnerability assessment inside ABA Bank’s Digital Security Center.',
      responsibilities: [
        'Monitor SIEM alerts and assist analysts in triaging potential security incidents.',
        'Perform routine vulnerability scans and document remediation steps.',
        'Support phishing simulation awareness campaigns and security audits.'
      ],
      qualifications: [
        'Pursuing a degree in Cybersecurity, Telecommunications & Networking, or Computer Science.',
        'Foundational knowledge of TCP/IP, Linux command line, and OWASP Top 10.'
      ]
    },
    {
      id: 'job-5',
      companyId: 'comp-5',
      title: 'Backend Node.js & MySQL Developer (Part-Time)',
      category: 'Software Engineering',
      location: 'Hybrid',
      jobType: 'Part-time',
      experienceLevel: 'Entry Level',
      salary: '$450 – $650 / month',
      postedDate: '2026-11-06',
      deadline: '2026-12-15',
      featured: false,
      status: 'Active',
      skills: ['Node.js', 'Express', 'MySQL', 'JavaScript', 'REST API'],
      description: 'Flexible part-time role designed around university class schedules. Help BookMeBus enhance booking APIs, payment webhook handlers, and MySQL query performance.',
      responsibilities: [
        'Develop and maintain RESTful endpoints using Node.js and Express.',
        'Design normalized MySQL schemas, indexes, and stored queries.',
        'Write unit and integration tests for booking microservices.'
      ],
      qualifications: [
        'Strong grasp of JavaScript/Node.js asynchronous programming and MySQL.',
        'Ability to commit 20–24 hours per week in a hybrid Phnom Penh setup.'
      ]
    },
    {
      id: 'job-6',
      companyId: 'comp-3',
      title: 'Cloud & Network Engineering Trainee',
      category: 'Networking & Telecom',
      location: 'Phnom Penh',
      jobType: 'Internship',
      experienceLevel: 'Student / No Experience',
      salary: '$300 / month',
      postedDate: '2026-11-04',
      deadline: '2026-12-10',
      featured: false,
      status: 'Active',
      skills: ['Networking', 'Linux', 'Docker', 'AWS', 'Routing & Switching'],
      description: 'A 6-month structured engineering traineeship for Telecommunications & Networking majors to master enterprise routing, Linux servers, and containerized cloud deployments.',
      responsibilities: [
        'Assist in configuring switches, firewalls, and VPN tunnels in staging labs.',
        'Automate Linux server health checks using Bash and Python.',
        'Support Docker-based service deployments and uptime monitoring.'
      ],
      qualifications: [
        'Telecom & Networking university student (Year 3 or 4) or recent graduate.',
        'CCNA coursework or equivalent networking lab experience.'
      ]
    },
    {
      id: 'job-7',
      companyId: 'comp-6',
      title: 'Digital Marketing & E-Commerce Intern',
      category: 'Digital Business & E-Commerce',
      location: 'Remote',
      jobType: 'Internship',
      experienceLevel: 'Student / No Experience',
      salary: '',
      postedDate: '2026-11-02',
      deadline: '2026-12-08',
      featured: false,
      status: 'Active',
      skills: ['SEO', 'Social Media', 'Content Strategy', 'Google Analytics', 'E-Commerce'],
      description: 'Support local Cambodian SMEs launching online storefronts. Learn practical SEO, campaign analytics, and conversion optimization from our remote team.',
      responsibilities: [
        'Audit client e-commerce product pages and improve SEO copy.',
        'Track campaign metrics in Google Analytics and prepare weekly summaries.',
        'Assist with social media scheduling and merchant onboarding guides.'
      ],
      qualifications: [
        'Enrolled in E-Commerce, Digital Business, or Marketing degree.',
        'Creative writing skills in Khmer and English.'
      ]
    },
    {
      id: 'job-8',
      companyId: 'comp-1',
      title: 'Junior QA Automation Engineer',
      category: 'Software Engineering',
      location: 'Phnom Penh',
      jobType: 'Full-time',
      experienceLevel: 'Junior',
      salary: '$600 – $850 / month',
      postedDate: '2026-10-29',
      deadline: '2026-11-28',
      featured: false,
      status: 'Active',
      skills: ['JavaScript', 'Playwright', 'Testing', 'REST API', 'Git'],
      description: 'Ensure high reliability across Wing Bank web and mobile banking releases by building automated end-to-end test suites and API verification scripts.',
      responsibilities: [
        'Author automated UI and API regression tests.',
        'Collaborate with developers to reproduce and verify bug fixes.',
        'Maintain CI test pipelines and release checklists.'
      ],
      qualifications: [
        '1 year of internship or project experience in QA or software development.',
        'Familiarity with JavaScript testing frameworks and Postman.'
      ]
    },
    {
      id: 'job-9',
      companyId: 'comp-7',
      title: 'Mobile App Developer Intern (Flutter)',
      category: 'Software Engineering',
      location: 'Phnom Penh',
      jobType: 'Internship',
      experienceLevel: 'Student / No Experience',
      salary: '$300 – $450 / month',
      postedDate: '2026-11-11',
      deadline: '2026-12-18',
      featured: false,
      status: 'Active',
      skills: ['Flutter', 'Dart', 'REST API', 'Git', 'UI/UX'],
      description: 'Join ACLEDA Bank’s Mobile Banking squad to assist with UI components, API integration, and automated testing for ACLEDA Mobile.',
      responsibilities: [
        'Build responsive Flutter screens from approved design specs.',
        'Integrate secure RESTful banking endpoints in staging environments.',
        'Write widget tests and document mobile component usage.'
      ],
      qualifications: [
        'Year 3 or 4 Computer Science / Software Engineering student.',
        'Hands-on academic or personal project built with Flutter or React Native.'
      ]
    },
    {
      id: 'job-10',
      companyId: 'comp-8',
      title: 'Data Analytics & BI Intern',
      category: 'Data Science & AI',
      location: 'Phnom Penh',
      jobType: 'Internship',
      experienceLevel: 'Student / No Experience',
      salary: '$280 – $400 / month',
      postedDate: '2026-11-10',
      deadline: '2026-12-20',
      featured: false,
      status: 'Active',
      skills: ['SQL', 'Python', 'Power BI', 'Data Visualization', 'Excel'],
      description: 'Work with Cellcard’s Consumer Insights team to analyze subscriber behavior, campaign performance, and 5G adoption dashboards.',
      responsibilities: [
        'Prepare weekly SQL queries and clean telecom datasets.',
        'Build interactive Power BI dashboards for product managers.',
        'Present data findings to cross-functional commercial teams.'
      ],
      qualifications: [
        'Pursuing a degree in Data Science, Statistics, or Computer Science.',
        'Comfortable writing SQL joins and creating charts in Power BI or Python.'
      ]
    },
    {
      id: 'job-11',
      companyId: 'comp-10',
      title: 'Cloud & DevOps Intern',
      category: 'Networking & Telecom',
      location: 'Phnom Penh',
      jobType: 'Internship',
      experienceLevel: 'Student / No Experience',
      salary: '$300 – $420 / month',
      postedDate: '2026-11-09',
      deadline: '2026-12-16',
      featured: false,
      status: 'Active',
      skills: ['Linux', 'Docker', 'Networking', 'AWS', 'Git'],
      description: 'Learn enterprise cloud hosting, CI/CD automation, and network monitoring alongside EZECOM’s infrastructure engineers.',
      responsibilities: [
        'Assist with Linux server provisioning and Docker container deployments.',
        'Monitor network uptime dashboards and log alerts.',
        'Document infrastructure runbooks and backup procedures.'
      ],
      qualifications: [
        'Telecommunications, Networking, or Computer Science university student.',
        'Familiarity with Linux terminal basics and TCP/IP networking.'
      ]
    },
    {
      id: 'job-12',
      companyId: 'comp-12',
      title: 'Full-Stack & Product Design Intern',
      category: 'UI/UX & Product Design',
      location: 'Hybrid',
      jobType: 'Internship',
      experienceLevel: 'Student / No Experience',
      salary: '$320 – $480 / month',
      postedDate: '2026-11-08',
      deadline: '2026-12-22',
      featured: false,
      status: 'Active',
      skills: ['Figma', 'React', 'JavaScript', 'HTML/CSS', 'Design Systems'],
      description: 'Collaborate with Slash’s venture studio engineers and product designers to prototype and ship modern SaaS products.',
      responsibilities: [
        'Create clickable Figma prototypes and reusable UI components.',
        'Pair with engineers to implement responsive React interfaces.',
        'Participate in weekly design critiques and user testing.'
      ],
      qualifications: [
        'University student with a portfolio of Figma or frontend web projects.',
        'Strong eye for typography, spacing, and usability.'
      ]
    },
    {
      id: 'job-13',
      companyId: 'comp-14',
      title: 'Linux & Systems Engineering Intern',
      category: 'Cybersecurity',
      location: 'Phnom Penh',
      jobType: 'Internship',
      experienceLevel: 'Student / No Experience',
      salary: '$250 – $380 / month',
      postedDate: '2026-11-07',
      deadline: '2026-12-19',
      featured: false,
      status: 'Active',
      skills: ['Linux', 'Git', 'Python', 'Networking', 'HTML/CSS'],
      description: 'Contribute to KOOMPI OS packaging, open-source developer tools, and school lab deployments across Cambodia.',
      responsibilities: [
        'Test and package Linux desktop applications for KOOMPI OS.',
        'Write automation scripts in Bash and Python for system setup.',
        'Collaborate with open-source maintainers on GitHub.'
      ],
      qualifications: [
        'Enthusiasm for Linux, open-source software, and systems engineering.',
        'Basic experience with Git and command-line scripting.'
      ]
    }
  ],

  students: [
    {
      id: 'stu-1',
      fullName: 'Vireak Jame',
      initials: 'VJ',
      email: 'vireak.jame@student.edu.kh',
      phone: '+855 12 489 320',
      location: 'Phnom Penh, Cambodia',
      university: 'Institute of Technology of Cambodia (ITC)',
      major: 'B.Sc. in Computer Science',
      year: 'Year 3 (Class of 2027)',
      gpa: '3.78 / 4.00',
      headline: 'Aspiring Full-Stack & Frontend Engineer | Computer Science Student',
      bio: 'Passionate Computer Science junior focused on building clean, accessible web applications with React, Node.js, and MySQL. Looking for a dynamic internship to apply engineering fundamentals to real Cambodian products.',
      skills: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'MySQL', 'Figma', 'Git', 'REST API'],
      education: [
        {
          school: 'Institute of Technology of Cambodia (ITC)',
          degree: 'Bachelor of Science in Computer Science',
          period: '2023 – 2027 (Expected)',
          details: 'Dean’s List Scholar • Relevant coursework: Data Structures, Web Development, Database Systems (MySQL), UI/UX Design.'
        },
        {
          school: 'Sisowath High School',
          degree: 'High School Diploma (Grade A)',
          period: '2020 – 2023',
          details: 'Mathematics & Science Track.'
        }
      ],
      experience: [
        {
          role: 'Student Web Lab Assistant',
          org: 'University Innovation Center',
          period: 'May 2026 – Present',
          details: 'Mentored Year 1–2 students in HTML/CSS, JavaScript fundamentals, and Git workflows during weekly coding clinics.'
        }
      ],
      projects: [
        {
          name: 'Campus Study Hub',
          tech: 'React, Node.js, MySQL',
          link: 'github.com/vireakjame/campus-study-hub',
          summary: 'Peer-to-peer course note sharing and study group scheduler used by 180+ university students.'
        },
        {
          name: 'Khmer FinLit Budget Tracker',
          tech: 'HTML, CSS, JavaScript, Chart.js',
          link: 'github.com/vireakjame/khmer-budget',
          summary: 'Bilingual student expense tracker supporting KHR and USD budgeting.'
        }
      ],
      cv: {
        fileName: 'Vireak_Jame_CV_2026.pdf',
        fileSize: '420 KB',
        uploadedAt: '2026-11-05'
      },
      status: 'Active'
    },
    {
      id: 'stu-2',
      fullName: 'Lam Chikheang',
      initials: 'LC',
      email: 'lam.chikheang@student.edu.kh',
      phone: '+855 96 712 441',
      location: 'Phnom Penh, Cambodia',
      university: 'Royal University of Phnom Penh (RUPP)',
      major: 'B.Sc. in Data Science',
      year: 'Year 4 (Class of 2026)',
      gpa: '3.85 / 4.00',
      headline: 'Final-Year Data Science Major | Python, SQL & ML Enthusiast',
      bio: 'Data Science senior specializing in predictive analytics and business intelligence.',
      skills: ['Python', 'SQL', 'MySQL', 'Machine Learning', 'Data Visualization', 'Power BI'],
      education: [
        {
          school: 'Royal University of Phnom Penh (RUPP)',
          degree: 'Bachelor of Science in Data Science',
          period: '2022 – 2026',
          details: 'Capstone Project: Khmer Sentiment Analysis for Local E-Commerce.'
        }
      ],
      experience: [],
      projects: [
        {
          name: 'Phnom Penh Traffic Predictor',
          tech: 'Python, scikit-learn',
          link: 'github.com/lamchikheang/traffic-ml',
          summary: 'Time-series congestion forecasting notebook.'
        }
      ],
      cv: {
        fileName: 'Lam_Chikheang_DataScience_CV.pdf',
        fileSize: '510 KB',
        uploadedAt: '2026-11-01'
      },
      status: 'Active'
    },
    {
      id: 'stu-3',
      fullName: 'Teramoto Ken',
      initials: 'TK',
      email: 'teramoto.ken@student.edu.kh',
      phone: '+855 77 305 890',
      location: 'Phnom Penh, Cambodia',
      university: 'National University of Management (NUM)',
      major: 'B.Sc. in E-Commerce',
      year: 'Year 3',
      gpa: '3.62 / 4.00',
      headline: 'UI/UX & Digital Product Student Designer',
      bio: 'Passionate about crafting human-centered digital products in Figma.',
      skills: ['Figma', 'Wireframing', 'User Research', 'Design Systems', 'HTML/CSS'],
      education: [
        {
          school: 'National University of Management (NUM)',
          degree: 'Bachelor of Science in E-Commerce',
          period: '2023 – 2027',
          details: 'Member of University Design Guild.'
        }
      ],
      experience: [],
      projects: [],
      cv: {
        fileName: 'Teramoto_Ken_Design_Portfolio_CV.pdf',
        fileSize: '510 KB',
        uploadedAt: '2026-11-01'
      },
      status: 'Active'
    },
    {
      id: 'stu-4',
      fullName: 'Phin Sophanea',
      initials: 'PS',
      email: 'phin.sophanea@student.edu.kh',
      phone: '+855 12 345 678',
      location: 'Phnom Penh, Cambodia',
      university: 'Cambodia Academy of Digital Technology (CADT)',
      major: 'B.Sc. in Information Technology',
      year: 'Year 4',
      gpa: '3.45 / 4.00',
      headline: 'Backend & Network Systems Student',
      bio: 'Focused on Linux administration, Node.js APIs, and cybersecurity basics.',
      skills: ['Node.js', 'MySQL', 'Linux', 'Networking', 'Docker'],
      education: [],
      experience: [],
      projects: [],
      cv: {
        fileName: 'Phin_Sophanea_IT_CV.pdf',
        fileSize: '380 KB',
        uploadedAt: '2026-10-28'
      },
      status: 'Active'
    }
  ],

  savedJobIds: ['job-2', 'job-5'],

  applications: [
    {
      id: 'app-1',
      jobId: 'job-1',
      studentId: 'stu-1',
      appliedDate: '2026-11-10',
      status: 'Under Review',
      cvUsed: 'Vireak_Jame_CV_2026.pdf',
      coverNote: 'I am a Year 3 Computer Science university student with hands-on React and REST API project experience. I would be thrilled to contribute to Wing Bank’s digital web experiences.',
      timeline: [
        { date: '2026-11-10', label: 'Application Submitted' },
        { date: '2026-11-11', label: 'Reviewed by Wing Bank HR & Frontend Lead' }
      ]
    },
    {
      id: 'app-2',
      jobId: 'job-4',
      studentId: 'stu-1',
      appliedDate: '2026-11-08',
      status: 'Pending',
      cvUsed: 'Vireak_Jame_CV_2026.pdf',
      coverNote: 'Excited to learn enterprise security monitoring and SIEM operations with ABA Bank’s team.',
      timeline: [
        { date: '2026-11-08', label: 'Application Submitted' }
      ]
    },
    {
      id: 'app-3',
      jobId: 'job-2',
      studentId: 'stu-1',
      appliedDate: '2026-11-03',
      status: 'Accepted',
      cvUsed: 'Vireak_Jame_CV_2026.pdf',
      coverNote: 'Attached my Campus Study Hub Figma prototypes and frontend component library work.',
      timeline: [
        { date: '2026-11-03', label: 'Application Submitted' },
        { date: '2026-11-05', label: 'Shortlisted for Portfolio Review' },
        { date: '2026-11-09', label: 'Accepted – Interview Invitation Sent' }
      ]
    },
    {
      id: 'app-4',
      jobId: 'job-8',
      studentId: 'stu-1',
      appliedDate: '2026-10-30',
      status: 'Rejected',
      cvUsed: 'Vireak_Jame_CV_2026.pdf',
      coverNote: 'Applying for Junior QA Automation role to grow my automated testing skills.',
      timeline: [
        { date: '2026-10-30', label: 'Application Submitted' },
        { date: '2026-11-04', label: 'Role filled by candidate with 1+ yr full-time QA experience' }
      ]
    },
    // Applicants for Company View (comp-1: Wing Bank)
    {
      id: 'app-5',
      jobId: 'job-1',
      studentId: 'stu-3',
      appliedDate: '2026-11-11',
      status: 'Pending',
      cvUsed: 'Teramoto_Ken_Design_Portfolio_CV.pdf',
      coverNote: 'Strong HTML/CSS and Figma collaboration background from university E-Commerce projects.',
      timeline: [{ date: '2026-11-11', label: 'Application Submitted' }]
    },
    {
      id: 'app-6',
      jobId: 'job-8',
      studentId: 'stu-2',
      appliedDate: '2026-11-06',
      status: 'Under Review',
      cvUsed: 'Lam_Chikheang_DataScience_CV.pdf',
      coverNote: 'Experienced in Python test automation and SQL data validation.',
      timeline: [
        { date: '2026-11-06', label: 'Application Submitted' },
        { date: '2026-11-08', label: 'Technical Screening Scheduled' }
      ]
    },
    {
      id: 'app-7',
      jobId: 'job-1',
      studentId: 'stu-4',
      appliedDate: '2026-11-11',
      status: 'Pending',
      cvUsed: 'Phin_Sophanea_IT_CV.pdf',
      coverNote: 'Year 4 Information Technology student at CADT with Node.js, MySQL, Linux, and REST API experience eager to contribute to Wing Bank.',
      timeline: [
        { date: '2026-11-11', label: 'Application Submitted' }
      ]
    }
  ]
};

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaults();
    const parsed = JSON.parse(raw);
    const merged = Object.assign(cloneDefaults(), parsed);
    // Ensure real company logos are populated even for older cached localStorage states
    if (Array.isArray(merged.companies)) {
      const logoMap = new Map(DEFAULT_DATA.companies.map(c => [c.id, c.logo]));
      merged.companies.forEach(c => {
        if (!c.logo && logoMap.has(c.id)) c.logo = logoMap.get(c.id);
      });
    }
    return merged;
  } catch (err) {
    console.warn('Could not load saved state, using defaults.', err);
    return cloneDefaults();
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Could not persist state.', err);
  }
}

window.AppState = loadState();
window.saveAppState = () => saveState(window.AppState);
window.resetAppState = () => {
  window.AppState = cloneDefaults();
  saveState(window.AppState);
};
