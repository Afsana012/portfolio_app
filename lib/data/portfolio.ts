export type ProjectCategoryFilter =
  | "All Projects"
  | "Full-Stack Development"
  | "Web Development"
  | "Database Systems"
  | "Artificial Intelligence"
  | "Robotics and Embedded Systems"
  | "Research"
  | "Business Workflow Solutions"

export interface ProjectItem {
  id: string
  index: string
  title: string
  subtitle?: string
  tagline?: string
  category: string
  filterCategories: ProjectCategoryFilter[]
  course?: string
  projectType: string
  academicGrade?: string
  team?: string
  teamSize?: string
  supervisor?: string
  myRole?: string
  status: "Completed" | "Ongoing"
  featured?: boolean
  summary: string
  problemStatement?: string
  features?: string[]
  workflow?: string[]
  stackGroups?: {
    label: string
    items: string[]
  }[]
  stack: string[]
  contributionNote?: string
  disclaimer?: string
  screenshot: string | null
  liveUrl: string | null
  repoUrl: string | null
}

export interface CourseItem {
  name: string
  status: "completed" | "ongoing" | "upcoming"
  highlighted?: boolean
}

export interface CourseCategory {
  id: string
  title: string
  courses: CourseItem[]
}

export type SkillIconKey =
  | "c"
  | "cpp"
  | "java"
  | "python"
  | "javascript"
  | "typescript"
  | "php"
  | "sql"
  | "html"
  | "css"
  | "react"
  | "nextjs"
  | "tailwind"
  | "bootstrap"
  | "nodejs"
  | "fastapi"
  | "django"
  | "flask"
  | "mysql"
  | "postgresql"
  | "sqlite"
  | "mongodb"
  | "firebase"
  | "numpy"
  | "pandas"
  | "opencv"
  | "jupyter"
  | "git"
  | "github"
  | "docker"
  | "vercel"
  | "postman"
  | "swagger"
  | "figma"
  | "jira"
  | "canva"
  | "notion"
  | "vscode"
  | "intellij"
  | "codeblocks"
  | "xampp"
  | "wireshark"
  | "cisco"
  | "raspberrypi"
  | "arduino"
  | "proteus"
  | "logisim"
  | "word"
  | "excel"
  | "powerpoint"
  | "sheets"

export interface SkillGroup {
  id: string
  title: string
  prominent?: boolean
  additional?: boolean
  items: {
    name: string
    iconKey: SkillIconKey
  }[]
}

export const PORTFOLIO_PROFILE = {
  monogram: "DAS",
  greeting: "HELLO, I'M",
  name: "Dil Afsana Swarna",
  role: "Full-Stack Engineer",
  company: "Zephlo",
  location: "Dhaka, Bangladesh",
  nationality: "Bangladeshi",
  university: "United International University (UIU)",
  degree: "Bachelor of Science in Computer Science and Engineering",
  specialization: "Software Engineering",
  academicStatus: "Undergraduate",
  supportingText:
    "CSE Undergraduate | Software Engineering Specialization | AI & ML Enthusiast",
  heroIntro:
    "I am a Full-Stack Engineer and Computer Science and Engineering undergraduate passionate about building reliable software, solving real-world problems, and exploring the intersection of technology, research, and creativity.",
  tagline: "Where Technology Meets Creativity.",
  portrait: {
    src: "/images/portrait.jpg",
    alt: "Dil Afsana Swarna — Full-Stack Engineer",
  },
  // Set these when verified URLs / files are ready. Hidden from UI while null.
  cvUrl: null as string | null,
  contact: {
    email: null as string | null,
    githubUrl: null as string | null,
    linkedinUrl: null as string | null,
    facebookPageUrl: null as string | null,
    location: "Dhaka, Bangladesh",
    formEndpoint: null as string | null,
  },
  primaryInterests: [
    "Full-Stack Development",
    "Software Engineering",
    "Artificial Intelligence",
    "Machine Learning",
    "Software Testing and Quality Assurance",
    "Database Management",
    "System Analysis and Design",
    "Research and Innovation",
  ],
}

export const PROFESSIONAL_STATS = [
  {
    id: "public-exams",
    numericValue: 5.0,
    decimals: 2,
    suffix: " / 5.00",
    label: "HSC & SSC GPA",
  },
  {
    id: "highest-gpa",
    numericValue: 4.0,
    decimals: 2,
    suffix: " / 4.00",
    label: "Highest Trimester GPA",
  },
  {
    id: "projects",
    numericValue: 10,
    decimals: 0,
    suffix: "",
    label: "Academic Projects",
  },
  {
    id: "merit",
    numericValue: 50,
    decimals: 0,
    suffix: "%",
    label: "Merit Scholarship",
  },
  {
    id: "waiver",
    numericValue: 25,
    decimals: 0,
    suffix: "%",
    label: "Tuition Fee Waiver",
  },
]

export const ABOUT_CONTENT = {
  heading: "About Me",
  paragraphs: [
    "I am a Full-Stack Engineer at Zephlo and a Computer Science and Engineering undergraduate at United International University, pursuing a specialization in Software Engineering.",
    "My academic and professional interests include full-stack development, software engineering, artificial intelligence, machine learning, database management, and software quality assurance. I enjoy exploring how technology can address real-world challenges and developing practical, user-focused software solutions.",
    "Throughout my undergraduate journey, I have worked on a variety of academic projects involving web development, database systems, artificial intelligence, robotics, embedded systems, and software engineering. These experiences have strengthened my technical foundation, analytical thinking, teamwork, and problem-solving abilities.",
    "Alongside technology, I have a strong passion for entrepreneurship, photography, creativity, and digital content creation. I previously founded and managed an online homemade cake business and currently manage my own digital content platform, All About Afsana, where I independently handle content creation, video editing, social media management, and brand collaborations.",
    "My experiences in engineering, business, research, public speaking, and creative activities have helped me develop a multidisciplinary perspective. I believe in continuous learning, meaningful innovation, and combining technical knowledge with creativity to make a positive impact.",
  ],
  pillars: [
    {
      title: "Engineering",
      detail: "Full-Stack Development, Software Engineering & QA",
    },
    {
      title: "Research",
      detail: "AI/ML Educational Systems & System Analysis",
    },
    {
      title: "Entrepreneurship",
      detail: "Founder of Afsana's Bakeshop & Workflow Design",
    },
    {
      title: "Creativity",
      detail: "All About Afsana Content Creation & Photography",
    },
  ],
}

export const EXPERIENCE_LIST = [
  {
    id: "zephlo-fullstack",
    title: "Full-Stack Engineer",
    company: "Zephlo",
    employmentType: "Part-time",
    workArrangement: "Remote",
    duration: "July 2026 – Present",
    status: "Currently Working",
    description:
      "Currently working as a Full-Stack Engineer at Zephlo while pursuing my undergraduate degree in Computer Science and Engineering. This role allows me to apply my academic knowledge in a professional environment and continue developing my practical software engineering skills.",
    note: "Specific responsibilities, company projects, achievements, and professional technology stack will be added as they become available.",
  },
]

export const EDUCATION_DATA = {
  university: {
    degree: "Bachelor of Science in Computer Science and Engineering",
    institution: "United International University (UIU)",
    location: "Dhaka, Bangladesh",
    duration: "2023 – 2027 (Expected)",
    specialization: "Software Engineering",
    scholarship: "50% Merit Scholarship",
    highestTrimesterGpa: "4.00 / 4.00",
    academicStatus: "Undergraduate",
    curriculum: "138 Credits",
  },
  publicExams: [
    {
      level: "Higher Secondary Certificate (HSC)",
      institution: "Government Bangabandhu College, Gopalganj",
      group: "Science",
      year: "2021",
      gpa: "5.00 / 5.00",
    },
    {
      level: "Secondary School Certificate (SSC)",
      institution: "Shaheed Hemayet Uddin Girls' School, Bagerhat",
      group: "Science",
      year: "2019",
      gpa: "5.00 / 5.00",
    },
  ],
  earlierJourney: [
    {
      level: "Junior School Certificate (JSC)",
      institution: "Shaheed Hemayet Uddin Girls' School, Bagerhat",
      year: "2016",
      gpa: "5.00 / 5.00",
    },
    {
      level: "Primary School Certificate (PSC)",
      institution: "M. Bodiuzzaman Biddaniketan",
      year: null as string | null,
      gpa: "5.00 / 5.00",
    },
  ],
}

export const COURSEWORK_CATEGORIES: CourseCategory[] = [
  {
    id: "programming",
    title: "Programming & Software Development",
    courses: [
      { name: "Introduction to Computer Systems", status: "completed" },
      { name: "Structured Programming Language", status: "completed" },
      { name: "Object-Oriented Programming", status: "completed" },
      { name: "Advanced Object-Oriented Programming", status: "completed" },
      { name: "Web Programming", status: "completed", highlighted: true },
    ],
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    courses: [
      { name: "System Analysis and Design", status: "completed", highlighted: true },
      { name: "Software Engineering", status: "completed" },
      { name: "Software Testing and Quality Assurance", status: "ongoing" },
    ],
  },
  {
    id: "algorithms-math",
    title: "Algorithms & Mathematics",
    courses: [
      { name: "Discrete Mathematics", status: "completed" },
      { name: "Data Structures and Algorithms I", status: "completed", highlighted: true },
      { name: "Data Structures and Algorithms II", status: "completed", highlighted: true },
      { name: "Theory of Computation", status: "completed" },
      { name: "Fundamental Calculus", status: "completed" },
      { name: "Calculus and Linear Algebra", status: "completed" },
      { name: "Coordinate Geometry and Vector Analysis", status: "completed" },
      { name: "Probability and Statistics", status: "completed" },
    ],
  },
  {
    id: "database-ai",
    title: "Database & Intelligent Systems",
    courses: [
      { name: "Database Management Systems", status: "completed", highlighted: true },
      { name: "Artificial Intelligence", status: "completed" },
      { name: "Machine Learning", status: "ongoing" },
    ],
  },
  {
    id: "systems-networking",
    title: "Computer Systems & Networking",
    courses: [
      { name: "Operating Systems", status: "completed" },
      { name: "Computer Networks", status: "completed", highlighted: true },
      { name: "Computer Architecture", status: "completed", highlighted: true },
      { name: "Digital Logic Design", status: "completed" },
      { name: "Microprocessors and Microcontrollers", status: "completed" },
    ],
  },
  {
    id: "business-management",
    title: "Business & Management",
    courses: [
      { name: "Industrial and Operational Management", status: "completed" },
      { name: "Economics", status: "completed" },
      { name: "Project Management", status: "ongoing" },
      { name: "Financial and Managerial Accounting", status: "ongoing" },
    ],
  },
  {
    id: "upcoming",
    title: "Upcoming Courses",
    courses: [
      { name: "Human Computer Interaction", status: "upcoming" },
      { name: "Software Architecture", status: "upcoming" },
      { name: "Data Mining", status: "upcoming" },
      { name: "Green Computing", status: "upcoming" },
      { name: "Computer Security", status: "upcoming" },
    ],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    prominent: true,
    items: [
      { name: "C", iconKey: "c" },
      { name: "C++", iconKey: "cpp" },
      { name: "Java", iconKey: "java" },
      { name: "Python", iconKey: "python" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "PHP", iconKey: "php" },
      { name: "SQL", iconKey: "sql" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    prominent: true,
    items: [
      { name: "HTML5", iconKey: "html" },
      { name: "CSS3", iconKey: "css" },
      { name: "React.js", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Bootstrap", iconKey: "bootstrap" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    prominent: true,
    items: [
      { name: "Node.js", iconKey: "nodejs" },
      { name: "FastAPI", iconKey: "fastapi" },
      { name: "Django", iconKey: "django" },
      { name: "Flask", iconKey: "flask" },
      { name: "PHP", iconKey: "php" },
    ],
  },
  {
    id: "databases",
    title: "Databases & Backend Platforms",
    prominent: true,
    items: [
      { name: "MySQL", iconKey: "mysql" },
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "SQLite", iconKey: "sqlite" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "Firebase", iconKey: "firebase" },
    ],
  },
  {
    id: "ai-data",
    title: "Artificial Intelligence & Data Analysis",
    prominent: true,
    items: [
      { name: "NumPy", iconKey: "numpy" },
      { name: "Pandas", iconKey: "pandas" },
      { name: "OpenCV", iconKey: "opencv" },
      { name: "Jupyter Notebook", iconKey: "jupyter" },
    ],
  },
  {
    id: "vcs-deploy",
    title: "Version Control & Deployment",
    prominent: true,
    items: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "Docker", iconKey: "docker" },
      { name: "Vercel", iconKey: "vercel" },
    ],
  },
  {
    id: "api-testing",
    title: "API Testing & Documentation",
    items: [
      { name: "Postman", iconKey: "postman" },
      { name: "Swagger / OpenAPI", iconKey: "swagger" },
    ],
  },
  {
    id: "design-pm",
    title: "UI/UX Design & Project Management",
    items: [
      { name: "Figma", iconKey: "figma" },
      { name: "Jira", iconKey: "jira" },
      { name: "Canva", iconKey: "canva" },
      { name: "Notion", iconKey: "notion" },
    ],
  },
  {
    id: "dev-tools",
    title: "Development Tools & Environments",
    additional: true,
    items: [
      { name: "Visual Studio Code", iconKey: "vscode" },
      { name: "IntelliJ IDEA", iconKey: "intellij" },
      { name: "Code::Blocks", iconKey: "codeblocks" },
      { name: "XAMPP", iconKey: "xampp" },
    ],
  },
  {
    id: "networking-tools",
    title: "Networking Tools",
    additional: true,
    items: [
      { name: "Wireshark", iconKey: "wireshark" },
      { name: "Cisco Packet Tracer", iconKey: "cisco" },
    ],
  },
  {
    id: "hardware-embedded",
    title: "Hardware & Embedded Systems",
    additional: true,
    items: [
      { name: "Raspberry Pi", iconKey: "raspberrypi" },
      { name: "Arduino IDE", iconKey: "arduino" },
      { name: "Proteus", iconKey: "proteus" },
      { name: "Logisim", iconKey: "logisim" },
    ],
  },
  {
    id: "productivity",
    title: "Productivity Tools",
    additional: true,
    items: [
      { name: "Microsoft Word", iconKey: "word" },
      { name: "Microsoft Excel", iconKey: "excel" },
      { name: "Microsoft PowerPoint", iconKey: "powerpoint" },
      { name: "Google Sheets", iconKey: "sheets" },
    ],
  },
]

export const CSE_KNOWLEDGE_AREAS = [
  {
    id: "se",
    title: "Software Engineering",
    note: "Academic Foundation",
    topics: [
      "Software Development Life Cycle (SDLC)",
      "Agile Development",
      "Scrum",
      "Waterfall Model",
      "Requirements Engineering",
      "Software Requirements Specification (SRS)",
      "System Analysis and Design",
      "UML",
      "Data Flow Diagrams",
      "Object-Oriented Programming",
      "Software Documentation",
    ],
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    note: "Academic Foundation",
    topics: [
      "Problem Solving",
      "Algorithm Design",
      "Searching and Sorting",
      "Linked Lists",
      "Stacks and Queues",
      "Trees",
      "Graph Algorithms",
      "Dynamic Programming",
      "Greedy Algorithms",
      "Divide and Conquer",
      "Time and Space Complexity",
    ],
  },
  {
    id: "db",
    title: "Database Engineering",
    note: "Academic Foundation",
    topics: [
      "Relational Database Design",
      "Entity Relationship Diagrams",
      "Database Normalization",
      "SQL Queries",
      "Joins and Subqueries",
      "CRUD Operations",
      "Database Transactions",
    ],
  },
  {
    id: "sqa",
    title: "Software Testing & Quality Assurance",
    note: "Currently Developing Knowledge",
    topics: [
      "Test Case Design",
      "Manual Testing",
      "Black-box Testing",
      "White-box Testing",
      "System Testing",
      "Equivalence Partitioning",
      "Boundary Value Analysis",
      "Combinatorial Interaction Testing",
    ],
  },
  {
    id: "aiml",
    title: "Artificial Intelligence & Machine Learning",
    note: "Academic Knowledge & Ongoing Learning",
    topics: [
      "Artificial Intelligence Fundamentals",
      "Search Algorithms",
      "Supervised Learning",
      "Unsupervised Learning",
      "Classification",
      "Regression",
      "Clustering",
      "K-Means Clustering",
      "Hierarchical Clustering",
      "Fuzzy C-Means",
      "DBSCAN",
      "HDBSCAN",
      "Cross-Validation",
      "Model Evaluation Fundamentals",
    ],
  },
  {
    id: "systems",
    title: "Computer Systems",
    note: "Academic Foundation",
    topics: [
      "Operating Systems",
      "Process Management",
      "CPU Scheduling",
      "Memory Management",
      "Computer Networks",
      "TCP/IP",
      "OSI Model",
      "Network Protocols",
      "Computer Architecture",
      "Embedded Systems Fundamentals",
    ],
  },
  {
    id: "research",
    title: "Research & Project Management",
    note: "Academic & FYDP Practice",
    topics: [
      "Literature Review",
      "Research Gap Analysis",
      "Technical Documentation",
      "System Modeling",
      "Project Planning",
      "Risk Management",
      "Team Collaboration",
    ],
  },
]

export const PROJECT_CATEGORIES: ProjectCategoryFilter[] = [
  "All Projects",
  "Full-Stack Development",
  "Web Development",
  "Database Systems",
  "Artificial Intelligence",
  "Robotics and Embedded Systems",
  "Research",
  "Business Workflow Solutions",
]

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: "bachnest",
    index: "01",
    title: "BachNest",
    subtitle: "Smart Accommodation and Rental Management Platform",
    tagline: "Trust in bachelor living.",
    category: "Full-Stack Web Development",
    filterCategories: ["Full-Stack Development", "Web Development"],
    course: "System Analysis and Design Lab & Software Engineering Lab",
    projectType: "Academic Group Project",
    team: "Team 4Ever",
    teamSize: "Five Members",
    myRole: "Frontend and Backend Developer",
    status: "Completed",
    featured: true,
    summary:
      "BachNest is a full-stack accommodation and rental management platform designed to address the challenges faced by bachelors searching for housing in Dhaka. It connects tenants, property owners, and administrators through a centralized, role-based web application.",
    problemStatement:
      "Bachelors in Dhaka face fragmented housing discovery, unverified listings, manual rent tracking, and lack of centralized communication or emergency support. BachNest unifies search, booking, digital rent management, complaint tracking, roommate matching, and SOS alerts.",
    features: [
      "User registration, login, and verification",
      "Room search and online booking",
      "Geolocation-based and radius-based property search",
      "Separate tenant, owner, and administrator dashboards",
      "Digital rent management & automated rent reminders",
      "bKash sandbox payment integration",
      "Complaint submission and tracking",
      "Ratings, reviews, and digital notice board",
      "Roommate compatibility matching",
      "Garage and parking space rental",
      "Real-time emergency SOS alerts",
      "Resident community and discussion features",
    ],
    stackGroups: [
      {
        label: "Frontend",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI", "Lucide React"],
      },
      {
        label: "Backend",
        items: ["Python", "FastAPI", "Pydantic", "REST APIs", "WebSocket"],
      },
      {
        label: "Database & Data",
        items: ["PostgreSQL", "PostGIS", "SQLAlchemy", "Alembic", "Redis"],
      },
      {
        label: "Auth & Services",
        items: [
          "JWT",
          "RBAC",
          "bKash Tokenized Checkout API (Sandbox)",
          "Google Maps API",
          "HTML5 Geolocation",
          "Cloudflare R2",
        ],
      },
      {
        label: "DevOps & Design",
        items: ["Docker", "Vercel", "Git", "GitHub", "Swagger UI", "Figma", "Jira"],
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "PostGIS",
      "Redis",
      "Docker",
    ],
    contributionNote:
      "Contributed to frontend and backend development as part of Team 4Ever (5 members), alongside system analysis, interface design, and collaborative project management. The technology stack shown reflects the full team project.",
    disclaimer:
      "Payment integration uses the bKash Tokenized Checkout Sandbox API for academic demonstration.",
    screenshot: null,
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "math-anxiety-fydp",
    index: "02",
    title: "AI-Powered Math Anxiety and Deficiency Platform",
    subtitle:
      "An AI-Powered Platform to Diagnose and Overcome Math Anxiety and Deficiency for STEM Success",
    category: "AI, Machine Learning, EdTech & Research",
    filterCategories: ["Artificial Intelligence", "Research"],
    course: "Final Year Design Project I, II, and III",
    projectType: "Flagship Research & FYDP",
    team: "Team 4Ever",
    teamSize: "Four Members",
    supervisor: "Dr. Suman Ahmmad",
    status: "Ongoing",
    featured: true,
    summary:
      "An AI-powered educational platform designed to identify mathematics anxiety and mathematical knowledge deficiencies among STEM learners and provide personalized learning support.",
    problemStatement:
      "STEM learners often struggle with undetected foundational math gaps alongside math anxiety. This platform combines educational assessment, gap analysis, intelligent recommendations, and continuous progress monitoring.",
    workflow: [
      "Assessment",
      "Gap Analysis",
      "Personalized Recommendation",
      "Learning",
      "Progress Monitoring",
      "Reassessment",
    ],
    features: [
      "Mathematics anxiety assessment (Proposed)",
      "Mathematical knowledge gap identification (Proposed)",
      "Working memory assessment (Proposed)",
      "AI and ML-based educational screening & error pattern analysis (Proposed)",
      "Personalized learning recommendations & adaptive support (Proposed)",
      "Student progress monitoring & performance tracking (Proposed)",
      "Optional webcam-based eye-blink analysis (Proposed)",
    ],
    stack: ["Artificial Intelligence", "Machine Learning", "Educational Technology", "Research"],
    disclaimer:
      "This is an ongoing Final Year Design Project for educational screening and learning support—not a clinical diagnostic system.",
    screenshot: null,
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "construction-crm",
    index: "03",
    title: "Construction CRM and Project Management System",
    category: "Business Workflow Design & Notion System",
    filterCategories: ["Business Workflow Solutions", "Database Systems"],
    projectType: "Professional Assessment Project",
    status: "Completed",
    summary:
      "Designed a Notion-based CRM and construction project management system to support sales workflows, project tracking, material management, and executive visibility.",
    features: [
      "Contacts, Opportunities, and Sales Activities databases",
      "Construction Projects and Materials & Orders databases",
      "Relational database connections across workflows",
      "Sales pipeline board & executive dashboard",
      "Team activity monitoring & overdue follow-up tracking",
      "Role-specific filtered views",
    ],
    stack: [
      "Notion",
      "Relational Databases",
      "CRM Design",
      "Workflow Management",
      "Dashboard Development",
      "Business Process Analysis",
    ],
    contributionNote:
      "Completed independently as a professional assessment project (not paid client work or employment).",
    screenshot: null,
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "pet-adoption-health",
    index: "04",
    title: "Pet Adoption and Health Management System",
    category: "Database Management & Software Development",
    filterCategories: ["Database Systems"],
    course: "Database Management Systems Laboratory",
    projectType: "Academic Project",
    academicGrade: "A",
    status: "Completed",
    summary:
      "An academic database management project focused on managing pet adoption and pet health-related information within an organized relational system.",
    stack: ["Relational Database Management", "Data Organization", "Database Application"],
    screenshot: null,
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "travel-bucket",
    index: "05",
    title: "Travel Bucket",
    category: "Web Development",
    filterCategories: ["Web Development"],
    course: "Web Programming",
    projectType: "Academic Project",
    academicGrade: "A",
    status: "Completed",
    summary:
      "A travel-themed web development project created as part of undergraduate Web Programming coursework, demonstrating practical web development experience.",
    stack: ["Web Development", "Coursework Project"],
    screenshot: null,
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "agri-hub",
    index: "06",
    title: "Agri Hub",
    category: "Object-Oriented Application Development",
    filterCategories: ["Full-Stack Development"],
    course: "Advanced Object-Oriented Programming Laboratory",
    projectType: "Academic Project",
    academicGrade: "A",
    status: "Completed",
    summary:
      "An agriculture-focused academic application developed in Advanced Object-Oriented Programming Laboratory, applying object-oriented design to practical software problem-solving.",
    stack: ["Object-Oriented Programming", "Software Problem Solving"],
    screenshot: null,
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "bangla-vowel-recognition",
    index: "07",
    title: "Bangla Vowel Recognition and Prediction",
    category: "Artificial Intelligence",
    filterCategories: ["Artificial Intelligence"],
    course: "Artificial Intelligence Laboratory",
    projectType: "Academic Project",
    status: "Completed",
    summary:
      "An artificial intelligence project exploring the application of AI techniques to the recognition and prediction of Bangla vowels.",
    stack: ["Artificial Intelligence", "Bangla Language Recognition"],
    screenshot: null,
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "library-management-system",
    index: "08",
    title: "Library Management System",
    category: "Structured Programming",
    filterCategories: ["Database Systems"],
    course: "Structured Programming Language Laboratory",
    projectType: "Academic Project",
    status: "Completed",
    summary:
      "An academic library management system developed during foundational programming coursework to organize and manage library records.",
    stack: ["Structured Programming", "Management System"],
    screenshot: null,
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "smart-waste-robotic-hand",
    index: "09",
    title: "Smart Waste Management System Using Robotic Hand",
    category: "Robotics & Electronics",
    filterCategories: ["Robotics and Embedded Systems"],
    course: "Electronics Laboratory",
    projectType: "Academic Project",
    status: "Completed",
    summary:
      "An academic robotics and electronics project exploring the use of a robotic hand for intelligent waste handling and hardware-oriented problem-solving.",
    stack: ["Robotics", "Electronics", "Hardware Problem-Solving"],
    screenshot: null,
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "rubiks-cube-solver",
    index: "10",
    title: "Automated Robotic Rubik's Cube Solver",
    category: "Robotics & Embedded Systems",
    filterCategories: ["Robotics and Embedded Systems"],
    course: "Microprocessors and Microcontrollers Laboratory",
    projectType: "Academic Project",
    status: "Ongoing",
    summary:
      "An ongoing robotics project exploring the automated solving of a Rubik's Cube by combining hardware, software, and embedded system concepts.",
    stack: ["Robotics", "Embedded Systems", "Microcontrollers"],
    screenshot: null,
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "smart-learning-system",
    index: "11",
    title: "Smart Learning System",
    category: "Embedded Systems & Educational Technology",
    filterCategories: ["Robotics and Embedded Systems"],
    course: "Microprocessors and Microcontrollers Laboratory",
    projectType: "Academic Project",
    status: "Ongoing",
    summary:
      "An ongoing academic project exploring the application of microprocessors and microcontrollers in a smart learning environment.",
    stack: ["Embedded Systems", "Microprocessors", "EdTech"],
    screenshot: null,
    liveUrl: null,
    repoUrl: null,
  },
]

export const RESEARCH_HIGHLIGHT = {
  sectionTitle: "Research & Innovation",
  title:
    "An AI-Powered Platform to Diagnose and Overcome Math Anxiety and Deficiency for STEM Success",
  course: "Final Year Design Project I, II, and III",
  team: "Team 4Ever (Four Members)",
  supervisor: "Dr. Suman Ahmmad",
  status: "Ongoing",
  overview:
    "Investigating how educational screening, mathematical knowledge gap identification, and adaptive learning recommendations can help STEM undergraduates overcome math anxiety and foundational deficiencies.",
  problem:
    "Many STEM students experience both conceptual math gaps and performance anxiety that traditional one-size-fits-all instruction fails to diagnose early.",
  objectives: [
    "Design an integrated educational screening workflow combining math anxiety and knowledge-gap assessment.",
    "Explore AI/ML-driven error pattern analysis and personalized learning recommendations.",
    "Track student progress over time through iterative reassessment.",
  ],
  workflow: [
    "Assessment",
    "Gap Analysis",
    "Recommendation",
    "Learning",
    "Progress Monitoring",
  ],
  researchSkills: [
    "Literature Review",
    "Research Gap Identification",
    "Requirement Analysis",
    "Technical Documentation",
    "System Design",
    "AI-Based Educational Solutions",
  ],
  note: "Educational screening and learning support research—ongoing FYDP, not yet published or peer-reviewed.",
}

export const ACHIEVEMENTS_DATA = {
  academic: [
    {
      title: "50% Merit Scholarship",
      institution: "United International University",
      period: "Summer 2026",
      description:
        "Received a 50% merit scholarship in recognition of achieving a perfect trimester GPA of 4.00 out of 4.00.",
    },
    {
      title: "25% Tuition Fee Waiver",
      institution: "United International University",
      period: "Fall 2026",
      description: "Received a 25% tuition fee waiver.",
    },
    {
      title: "Perfect Trimester GPA — 4.00 / 4.00",
      institution: "United International University",
      period: "Undergraduate",
      description:
        "Achieved the highest possible trimester GPA during undergraduate studies.",
    },
    {
      title: "Consistent Academic Excellence (GPA 5.00 / 5.00)",
      institution: "Public Examinations",
      period: "PSC · JSC · SSC · HSC",
      description:
        "Achieved GPA 5.00 out of 5.00 in all four public examinations: PSC, JSC, SSC, and HSC.",
    },
  ],
  creative: [
    {
      title: "Photography Awards and Certificates",
      organizer: "Kazi & Kazi Tea",
      period: "2020 – 2022",
      description:
        "Received multiple photography awards and certificates through photography competitions organized by Kazi & Kazi Tea during the pandemic period.",
    },
    {
      title: "Extempore Speech Awards",
      organizer: "High School Competitions",
      period: "High School",
      description:
        "Received multiple prizes and certificates through participation in extempore speech competitions.",
    },
    {
      title: "Debate Awards",
      organizer: "High School Competitions",
      period: "High School",
      description:
        "Participated in debate competitions and received multiple prizes and certificates.",
    },
    {
      title: "Drawing and Creative Arts Awards",
      organizer: "Primary & High School",
      period: "Early Creative Journey",
      description:
        "Received multiple prizes and certificates in drawing competitions throughout primary and high school years, developing visual awareness and attention to detail (discontinued regular drawing practice afterward).",
    },
  ],
}

export const ENTREPRENEURSHIP_DATA = {
  name: "Afsana's Bakeshop",
  role: "Founder and Owner",
  type: "Online Homemade Cake Business",
  status: "Previously Operated",
  description:
    "Founded and managed Afsana's Bakeshop, an online-based homemade cake business. This entrepreneurial experience allowed me to explore my passion for baking while gaining practical exposure to business operations and customer-oriented entrepreneurship.",
  skills: [
    "Entrepreneurship",
    "Small Business Management",
    "Creativity",
    "Business Communication",
    "Customer-Oriented Thinking",
    "Time Management",
    "Responsibility",
  ],
}

export const CONTENT_CREATION_DATA = {
  name: "All About Afsana",
  role: "Content Creator and Page Manager",
  platform: "Facebook",
  status: "Currently Active",
  description:
    "All About Afsana is my personal digital content platform, where I independently manage the complete content creation process, from planning and filming to video editing, publishing, and audience engagement. Through this platform, I create lifestyle, university, travel, food, and everyday experience-based content while collaborating with brands and developing my personal digital identity.",
  responsibilities: [
    "Content Planning",
    "Content Creation",
    "Video Recording",
    "Video Editing",
    "Thumbnail Design",
    "Social Media Management",
    "Brand Collaborations",
    "Audience Engagement",
    "Creative Storytelling",
    "Personal Branding",
  ],
}

export const CLUBS_AND_ACTIVITIES = {
  clubs: [
    {
      name: "UIU Computer Club",
      role: "General Member",
      institution: "United International University",
      category: "Technology and Computing",
    },
    {
      name: "UIU App Forum",
      role: "General Member",
      institution: "United International University",
      category: "Application Development and Innovation",
    },
    {
      name: "UIU Photography Club",
      role: "General Member",
      institution: "United International University",
      category: "Photography and Creative Activities",
    },
  ],
  activities: [
    {
      title: "Scouting",
      role: "Scout Member",
      period: "School Years",
      description:
        "Involved in scouting activities that encouraged teamwork, discipline, responsibility, and collaboration.",
    },
    {
      title: "Public Speaking and Debate",
      role: "Competitor",
      period: "High School",
      description:
        "Participated in extempore speech and debate competitions and received multiple prizes and certificates, strengthening communication, critical thinking, confidence, and presentation skills.",
    },
    {
      title: "Event Anchoring",
      role: "Host & Anchor",
      period: "High School",
      description:
        "Hosted and anchored school programs, developing experience in public communication, stage presentation, and audience engagement.",
    },
  ],
}

export const SOFT_SKILLS = [
  { name: "Communication", context: "Public speaking, anchoring & Zephlo collaboration" },
  { name: "Teamwork", context: "Team 4Ever (BachNest & FYDP) & Scouting" },
  { name: "Problem Solving", context: "Algorithms, debugging & system design" },
  { name: "Critical Thinking", context: "Debate competitions & research gap analysis" },
  { name: "Creativity", context: "Baking, photography & content production" },
  { name: "Public Speaking", context: "Extempore speech & debate awards" },
  { name: "Presentation Skills", context: "Academic demos & event anchoring" },
  { name: "Adaptability", context: "Balancing engineering work & CSE studies" },
  { name: "Time Management", context: "Managing part-time role, UIU & content" },
  { name: "Collaboration", context: "5-member & 4-member engineering teams" },
  { name: "Entrepreneurship", context: "Founded & operated Afsana's Bakeshop" },
  { name: "Continuous Learning", context: "Exploring AI, ML & SQA methodologies" },
  { name: "Analytical Thinking", context: "System Analysis & Database Normalization" },
  { name: "Responsibility", context: "Independent business & page management" },
  { name: "Creative Storytelling", context: "Video & visual narratives on All About Afsana" },
]

export const HOBBIES = [
  {
    id: "traveling",
    title: "Traveling",
    description:
      "Exploring new places, discovering different environments, and creating memorable experiences.",
  },
  {
    id: "cooking",
    title: "Cooking",
    description:
      "Experimenting with flavors, discovering recipes, and enjoying the creative process of preparing food.",
  },
  {
    id: "baking",
    title: "Baking",
    description:
      "Creating homemade baked treats and exploring the art of baking.",
  },
  {
    id: "gardening",
    title: "Gardening",
    description:
      "Connecting with nature and enjoying the process of nurturing plants.",
  },
  {
    id: "art",
    title: "Art",
    description:
      "Appreciating creativity, artistic expression, and visual aesthetics.",
  },
  {
    id: "content-creation",
    title: "Content Creation",
    description:
      "Capturing everyday moments, creating visual stories, and sharing meaningful experiences through digital platforms.",
  },
]

export const LANGUAGES = [
  { name: "Bangla", level: "Native" },
  { name: "English", level: "Proficiency level to be confirmed" },
]
