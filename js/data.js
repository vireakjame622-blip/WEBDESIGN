const TRACKS = [
  {
    name: "Data / BI",
    description: "SQL querying, data cleaning, dashboards, and reporting.",
    sampleSkills: ["SQL", "Python", "Power BI"]
  },
  {
    name: "Frontend",
    description: "Semantic HTML, responsive CSS layouts, UI design, and web interfaces.",
    sampleSkills: ["HTML/CSS", "JavaScript", "Figma"]
  },
  {
    name: "Backend / Full-Stack",
    description: "APIs, databases, Linux servers, and cloud deployment.",
    sampleSkills: ["Node.js", "MySQL", "Linux"]
  },
  {
    name: "QA / IT Support",
    description: "Automated testing, network setup, and security monitoring.",
    sampleSkills: ["Testing", "Networking", "Linux"]
  }
];

const BASELINE_SKILLS = ["HTML/CSS", "JavaScript", "SQL", "Python", "Git"];

const COMPANIES = [
  { id: "comp-1", name: "Wing Bank (Cambodia) Plc", logo: "assets/logos/wingbank.png", industry: "FinTech & Digital Banking", location: "Phnom Penh", description: "Wing Bank provides mobile payment, transfer, and digital banking services across Cambodia." },
  { id: "comp-2", name: "Pathmazing Inc.", logo: "assets/logos/pathmazing.png", industry: "Software & Product Studio", location: "Phnom Penh", description: "Pathmazing is a Phnom Penh software company that builds web platforms and mobile apps." },
  { id: "comp-3", name: "Smart Axiata", logo: "assets/logos/smart.png", industry: "Telecommunications", location: "Phnom Penh", description: "Smart Axiata operates mobile, data, and digital services in Cambodia and runs student internships." },
  { id: "comp-4", name: "ABA Bank Digital Lab", logo: "assets/logos/ababank.png", industry: "Banking & FinTech", location: "Phnom Penh", description: "ABA Bank Digital Lab builds the ABA Mobile app, banking APIs, security systems, and data tools." },
  { id: "comp-5", name: "BookMeBus", logo: "assets/logos/bookmebus.png", industry: "Travel Tech", location: "Phnom Penh (Hybrid)", description: "BookMeBus runs an online bus and ferry ticketing site for Cambodia and nearby countries." },
  { id: "comp-6", name: "Codingate Technology", logo: "assets/logos/codingate.png", industry: "Web & Mobile Solutions", location: "Siem Reap / Remote", description: "Codingate Technology builds websites and online store tools for small businesses." },
  { id: "comp-7", name: "ACLEDA Bank Plc.", logo: "assets/logos/acleda.png", industry: "Banking & FinTech", location: "Phnom Penh", description: "ACLEDA Bank develops ACLEDA Mobile, core banking software, and security operations." },
  { id: "comp-8", name: "Cellcard (CamGSM)", logo: "assets/logos/cellcard.png", industry: "Telecommunications", location: "Phnom Penh", description: "Cellcard is a Cambodian mobile carrier with teams in networks, cloud services, and analytics." },
  { id: "comp-9", name: "Metfone (Viettel Cambodia)", logo: "assets/logos/metfone.png", industry: "Telecommunications & IT", location: "Phnom Penh", description: "Metfone provides fiber internet, mobile networks, and business IT services nationwide." },
  { id: "comp-10", name: "EZECOM", logo: "assets/logos/ezecom.png", industry: "ISP & Cloud", location: "Phnom Penh", description: "EZECOM provides internet connectivity, cloud hosting, and network security for businesses." },
  { id: "comp-11", name: "Nham24", logo: "assets/logos/nham24.png", industry: "Food & Delivery Tech", location: "Phnom Penh", description: "Nham24 builds a food delivery, grocery, and courier app across Cambodia." },
  { id: "comp-12", name: "Slash", logo: "assets/logos/slash.png", industry: "Software Studio", location: "Phnom Penh (Hybrid)", description: "Slash designs and builds web and mobile products with startups and companies." },
  { id: "comp-13", name: "Sabay Digital", logo: "assets/logos/sabay.png", industry: "Digital Media", location: "Phnom Penh", description: "Sabay Digital publishes Khmer news sites, video content, and online games." },
  { id: "comp-14", name: "KOOMPI", logo: "assets/logos/koompi.png", industry: "Hardware & OS", location: "Phnom Penh", description: "KOOMPI builds affordable laptops and maintains a Linux operating system for schools." },
  { id: "comp-15", name: "Techo Startup Center", logo: "assets/logos/techostartup.png", industry: "GovTech & Startups", location: "Phnom Penh", description: "Techo Startup Center supports early tech startups, public software projects, and students." },
  { id: "comp-16", name: "CamboTicket", logo: "assets/logos/camboticket.png", industry: "Travel Tech", location: "Phnom Penh", description: "CamboTicket runs a booking website for bus, ferry, and transfer tickets." }
];

const JOBS = [
  {
    id: "job-1",
    companyId: "comp-1",
    title: "Frontend Developer Intern (React / JavaScript)",
    track: "Frontend",
    location: "Phnom Penh",
    jobType: "Internship",
    paymentStatus: "Paid",
    salary: "$300 – $450 / month",
    postedDate: "Nov 10, 2026",
    mandatorySkills: ["HTML/CSS", "JavaScript", "React"],
    preferredSkills: ["Git", "REST API"],
    description: "Work with Wing Bank's Digital Channels team on responsive web dashboards and customer sign-up pages.",
    responsibilities: [
      "Build reusable UI parts with React, HTML5, and CSS.",
      "Turn Figma wireframes into working web pages.",
      "Connect frontend views to REST API endpoints."
    ],
    qualifications: [
      "Studying Computer Science or Software Engineering.",
      "Basic experience with HTML, CSS, JavaScript, and Git."
    ]
  },
  {
    id: "job-2",
    companyId: "comp-2",
    title: "UI/UX Design Intern",
    track: "Frontend",
    location: "Phnom Penh",
    jobType: "Internship",
    paymentStatus: "Paid",
    salary: "$250 – $400 / month",
    postedDate: "Nov 9, 2026",
    mandatorySkills: ["Figma", "Wireframing", "Design Systems"],
    preferredSkills: ["User Research", "Prototyping"],
    description: "Join product designers at Pathmazing to make wireframes, update Figma components, and run usability tests.",
    responsibilities: [
      "Create user flows, wireframes, and mockups in Figma.",
      "Update shared colors, text styles, and components.",
      "Help run usability tests with students and users."
    ],
    qualifications: [
      "Class projects or a small portfolio in Figma.",
      "Clear communication in Khmer and English."
    ]
  },
  {
    id: "job-3",
    companyId: "comp-3",
    title: "Junior Data Science & Analytics Associate",
    track: "Data / BI",
    location: "Phnom Penh",
    jobType: "Full-time",
    paymentStatus: "Paid",
    salary: "$650 – $900 / month",
    postedDate: "Nov 8, 2026",
    mandatorySkills: ["Python", "SQL", "MySQL"],
    preferredSkills: ["Data Visualization", "Machine Learning"],
    description: "Help Smart Axiata clean and analyze telecom datasets using SQL and Python.",
    responsibilities: [
      "Write SQL queries to pull and clean customer data.",
      "Build charts and reports for product teams.",
      "Help senior analysts test prediction models in Python."
    ],
    qualifications: [
      "Final-year student or graduate in Data Science or CS.",
      "Comfort with Python and MySQL or PostgreSQL."
    ]
  },
  {
    id: "job-4",
    companyId: "comp-4",
    title: "Cybersecurity Operations (SOC) Intern",
    track: "QA / IT Support",
    location: "Phnom Penh",
    jobType: "Internship",
    paymentStatus: "Paid",
    salary: "$350 – $500 / month",
    postedDate: "Nov 7, 2026",
    mandatorySkills: ["Linux", "Network Security", "SIEM"],
    preferredSkills: ["TCP/IP", "Python"],
    description: "Learn security monitoring, threat checks, and basic audits inside ABA Bank's Digital Security Center.",
    responsibilities: [
      "Watch SIEM alerts and review possible incidents.",
      "Run scheduled scans and record fix steps.",
      "Help prepare internal security notes."
    ],
    qualifications: [
      "Studying Cybersecurity, Networking, or Computer Science.",
      "Basic knowledge of TCP/IP and Linux terminal."
    ]
  },
  {
    id: "job-5",
    companyId: "comp-5",
    title: "Backend Node.js & MySQL Developer (Part-Time)",
    track: "Backend / Full-Stack",
    location: "Hybrid",
    jobType: "Part-time",
    paymentStatus: "Paid",
    salary: "$450 – $650 / month",
    postedDate: "Nov 6, 2026",
    mandatorySkills: ["Node.js", "Express", "MySQL"],
    preferredSkills: ["JavaScript", "REST API"],
    description: "Part-time schedule built around university classes. Help BookMeBus maintain booking APIs and MySQL queries.",
    responsibilities: [
      "Build and fix REST API routes with Node.js and Express.",
      "Design normalized MySQL tables and indexes.",
      "Write simple tests for booking endpoints."
    ],
    qualifications: [
      "Comfort with JavaScript, Node.js, and MySQL.",
      "Available 20 to 24 hours per week."
    ]
  },
  {
    id: "job-6",
    companyId: "comp-3",
    title: "Cloud & Network Engineering Trainee",
    track: "QA / IT Support",
    location: "Phnom Penh",
    jobType: "Internship",
    paymentStatus: "Paid",
    salary: "$300 / month",
    postedDate: "Nov 4, 2026",
    mandatorySkills: ["Networking", "Linux", "Docker"],
    preferredSkills: ["AWS", "Routing & Switching"],
    description: "Six-month traineeship for networking students to practice routing, Linux servers, and Docker.",
    responsibilities: [
      "Help set up switches, firewalls, and VPN tunnels.",
      "Write short scripts for Linux server checks.",
      "Help deploy Docker services and track uptime."
    ],
    qualifications: [
      "Year 3 or Year 4 Telecom & Networking student.",
      "CCNA coursework or similar lab practice."
    ]
  },
  {
    id: "job-7",
    companyId: "comp-6",
    title: "Digital Marketing & E-Commerce Intern",
    track: "Data / BI",
    location: "Remote",
    jobType: "Internship",
    paymentStatus: "Not Stated",
    salary: "",
    postedDate: "Nov 2, 2026",
    mandatorySkills: ["SEO", "Social Media", "Content Strategy"],
    preferredSkills: ["Google Analytics", "E-Commerce"],
    description: "Help local small businesses set up online stores, check SEO text, and track weekly traffic reports.",
    responsibilities: [
      "Review client product pages and improve SEO text.",
      "Track site traffic in Google Analytics.",
      "Help schedule social posts and setup guides."
    ],
    qualifications: [
      "Studying E-Commerce, Digital Business, or Marketing.",
      "Good writing skills in Khmer and English."
    ]
  },
  {
    id: "job-8",
    companyId: "comp-1",
    title: "Junior QA Automation Engineer",
    track: "QA / IT Support",
    location: "Phnom Penh",
    jobType: "Full-time",
    paymentStatus: "Paid",
    salary: "$600 – $850 / month",
    postedDate: "Oct 29, 2026",
    mandatorySkills: ["JavaScript", "Playwright", "Testing"],
    preferredSkills: ["REST API", "Git"],
    description: "Test Wing Bank web and mobile releases with automated end-to-end tests and API checks.",
    responsibilities: [
      "Write automated UI and API regression tests.",
      "Work with developers to reproduce and verify bug fixes.",
      "Keep release checklists up to date."
    ],
    qualifications: [
      "One year of internship or project work in QA.",
      "Basic experience with JavaScript test tools."
    ]
  },
  {
    id: "job-9",
    companyId: "comp-7",
    title: "Mobile App Developer Intern (Flutter)",
    track: "Frontend",
    location: "Phnom Penh",
    jobType: "Internship",
    paymentStatus: "Paid",
    salary: "$300 – $450 / month",
    postedDate: "Nov 11, 2026",
    mandatorySkills: ["Flutter", "Dart", "REST API"],
    preferredSkills: ["Git", "UI/UX"],
    description: "Join ACLEDA Bank's mobile team to build UI screens, connect test APIs, and write widget tests.",
    responsibilities: [
      "Build responsive Flutter screens from design specs.",
      "Connect test banking API endpoints in staging.",
      "Write widget tests and short component notes."
    ],
    qualifications: [
      "Year 3 or Year 4 Computer Science student.",
      "At least one app built with Flutter or React Native."
    ]
  },
  {
    id: "job-10",
    companyId: "comp-8",
    title: "Data Analytics & BI Intern",
    track: "Data / BI",
    location: "Phnom Penh",
    jobType: "Internship",
    paymentStatus: "Paid",
    salary: "$280 – $400 / month",
    postedDate: "Nov 10, 2026",
    mandatorySkills: ["SQL", "Python", "Power BI"],
    preferredSkills: ["Data Visualization", "Excel"],
    description: "Work with Cellcard's Consumer Insights team to analyze subscriber trends and 5G usage.",
    responsibilities: [
      "Write weekly SQL queries and clean telecom tables.",
      "Build Power BI dashboards for product managers.",
      "Share short summaries with business teams."
    ],
    qualifications: [
      "Studying Data Science, Statistics, or Computer Science.",
      "Comfortable with SQL joins and Power BI charts."
    ]
  },
  {
    id: "job-11",
    companyId: "comp-10",
    title: "Cloud & DevOps Intern",
    track: "Backend / Full-Stack",
    location: "Phnom Penh",
    jobType: "Internship",
    paymentStatus: "Paid",
    salary: "$300 – $420 / month",
    postedDate: "Nov 9, 2026",
    mandatorySkills: ["Linux", "Docker", "Networking"],
    preferredSkills: ["AWS", "Git"],
    description: "Learn cloud hosting, CI/CD basics, and network monitoring with EZECOM engineers.",
    responsibilities: [
      "Help set up Linux servers and Docker containers.",
      "Check uptime dashboards and server log alerts.",
      "Update setup guides and backup notes."
    ],
    qualifications: [
      "Studying Networking or Computer Science.",
      "Basic Linux terminal and TCP/IP knowledge."
    ]
  },
  {
    id: "job-12",
    companyId: "comp-12",
    title: "Full-Stack & Product Design Intern",
    track: "Frontend",
    location: "Hybrid",
    jobType: "Internship",
    paymentStatus: "Paid",
    salary: "$320 – $480 / month",
    postedDate: "Nov 8, 2026",
    mandatorySkills: ["Figma", "React", "JavaScript"],
    preferredSkills: ["HTML/CSS", "Design Systems"],
    description: "Work with engineers and designers at Slash to prototype and build web app features.",
    responsibilities: [
      "Make clickable Figma prototypes and components.",
      "Pair with engineers to code responsive React screens.",
      "Join weekly design reviews and user tests."
    ],
    qualifications: [
      "University student with Figma or frontend samples.",
      "Attention to layout, spacing, and readable text."
    ]
  },
  {
    id: "job-13",
    companyId: "comp-14",
    title: "Linux & Systems Engineering Intern",
    track: "Backend / Full-Stack",
    location: "Phnom Penh",
    jobType: "Internship",
    paymentStatus: "Paid",
    salary: "$250 – $380 / month",
    postedDate: "Nov 7, 2026",
    mandatorySkills: ["Linux", "Git", "Python"],
    preferredSkills: ["Networking", "HTML/CSS"],
    description: "Work on KOOMPI OS software packages, developer tools, and school lab setups.",
    responsibilities: [
      "Test and package Linux desktop apps for KOOMPI OS.",
      "Write Bash and Python scripts for lab setup tasks.",
      "Review issues with contributors on GitHub."
    ],
    qualifications: [
      "Interest in Linux, open-source tools, and systems.",
      "Basic experience with Git and command-line scripts."
    ]
  }
];
