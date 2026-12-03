export const personalInfo = {
  name: "Abdul Wasay Ali",
  title: "Software Engineer",
  subtitle: "Mobile App Developer",
  email: "wasay3105@gmail.com",
  phone: "+92 3110214934",
  location: "C Area, Liaquatabad, Karachi",
  resumeUrl: "/resume.pdf",
  profileImage: "/images/my-picture.webp",
  social: {
    github: "https://github.com/AbdulWasayAli",
    linkedin: "https://www.linkedin.com/in/abdul-wasay-ali-295480256/",
    twitter: "https://x.com/AbdulWasayAli09",
    instagram: "https://www.instagram.com/abdulwasayali09?igsh=MXd2bG00dzdmaDZyYw==",
    facebook: "https://www.facebook.com/share/16UkcssCFn/",
  },
};

export const heroData = {
  greeting: "Hi, I'm",
  name: "Abdul Wasay Ali",
  title: "Software Engineer",
  roles: [
    { text: "Flutter & Dart Mobile Apps", badge: "iOS & Android" },
    { text: "MERN Stack Web Platforms", badge: "React & Node" },
    { text: "Cross-Platform Systems", badge: "Full-Stack" },
  ],
  description:
    "Turning ideas into high-performance web & cross-platform mobile apps with clean code and intuitive design.",
  cta: {
    primary: "View My Work",
    secondary: "Download Resume",
  },
};

export const aboutData = {
  paragraphs: [
    "I'm Abdul Wasay Ali — a Software Engineer & Mobile App Developer based in Karachi, Pakistan. I am currently working as a MERN Stack Intern at 10Pearls Pakistan while pursuing my Diploma in Software Engineering alongside Intermediate studies from Aptech (SBTE).",
    "Through my industry internship and personal builds, I have developed a strong foundation across front-end, back-end, and cross-platform mobile architecture. I love turning real-world problems into clean, scalable digital solutions.",
    "Always eager to build and collaborate, I focus on shipping production-ready web platforms and mobile applications with clean code and intuitive design.",
  ],
  stats: [
    { value: "7+", label: "Projects Completed" },
    { value: "15+", label: "Skills Mastered" },
    { value: "2+", label: "Years Building" },
  ],
};

export const timelineData = [
  {
    type: "experience",
    title: "MERN Stack Intern",
    program: "Shine Internship Program (Cohort 10)",
    organization: "10Pearls Pakistan · Remote",
    organizationUrl: "https://10pearls.com/",
    period: "Nov 2026 — Present",
    badge: "Current Role",
    logo: "/images/10pearls-logo.png",
    description:
      "Selected for the prestigious 10Pearls Shine Internship Program 2026 (Cohort 10), an intensive engineering track focusing on building production-ready web applications using the MERN stack (Node.js, Express.js, React.js, and MongoDB).",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Git"],
    iconName: "Briefcase",
  },
  {
    type: "education",
    title: "Diploma in Software Engineering",
    organization: "Aptech Computer Education, Shahrah-e-Faisal (Continuing)",
    period: "2024 — 2027",
    description:
      "Pursuing a 3-year comprehensive software engineering diploma focusing on full-stack web development, databases, cross-platform mobile apps, and enterprise software design patterns.",
    iconName: "GraduationCap",
  },
  {
    type: "education",
    title: "Intermediate",
    organization: "Aptech Computer Education, Shahrah-e-Faisal · SBTE (Sindh Board of Technical Education) (Continuing)",
    period: "2026 — 2027",
    description:
      "Continuing intermediate studies in Computer Science under the Sindh Board of Technical Education (SBTE) alongside professional software engineering qualifications.",
    iconName: "BookOpen",
  },
  {
    type: "education",
    title: "Matriculation — Science Group (Biology)",
    organization: "Dehli Government Boys Secondary School, Karachi",
    period: "2020 — 2021",
    description:
      "Completed secondary school certificate with a strong foundation in science, analytical inquiry, and academic discipline.",
    iconName: "School",
  },
];

// Aliases for compatibility
export const experienceData = timelineData;
export const workExperienceData = [timelineData[0]];
export const educationData = timelineData.slice(1);

export const skillsData = {
  categories: [
    {
      title: "Frontend",
      icon: "💻",
      skills: [
        { name: "HTML5", context: "Core Web", icon: "FaHtml5" },
        { name: "CSS3", context: "Responsive UI", icon: "FaCss3Alt" },
        { name: "JavaScript", context: "ES6+ & DOM", icon: "FaJs" },
        { name: "Bootstrap", context: "3+ Projects", icon: "FaBootstrap" },
        { name: "React.js", context: "10Pearls MERN", icon: "FaReact" },
      ],
    },
    {
      title: "Backend & Data",
      icon: "⚙️",
      skills: [
        { name: "Python", context: "Scripting & AI", icon: "SiPython" },
        { name: "R Programming", context: "Data Analysis", icon: "SiR" },
        { name: "Node.js", context: "10Pearls MERN", icon: "FaNodeJs" },
        { name: "Express.js", context: "REST APIs", icon: "SiExpress" },
        { name: "PHP", context: "Full-Stack", icon: "FaPhp" },
        { name: "Laravel", context: "MVC Systems", icon: "FaLaravel" },
        { name: "C# / .NET", context: "ASP.NET Core", icon: "SiDotnet" },
        { name: "MySQL", context: "Relational DB", icon: "SiMysql" },
        { name: "SQL Server", context: "EF Core", icon: "SiMicrosoftsqlserver" },
        { name: "MongoDB", context: "10Pearls MERN", icon: "SiMongodb" },
      ],
    },
    {
      title: "Mobile",
      icon: "📱",
      skills: [
        { name: "Dart", context: "2+ Apps", icon: "SiDart" },
        { name: "Flutter", context: "iOS & Android", icon: "SiFlutter" },
        { name: "Firebase", context: "Auth & Firestore", icon: "SiFirebase" },
      ],
    },
    {
      title: "Tools & Others",
      icon: "🛠️",
      skills: [
        { name: "Git", context: "Daily Workflow", icon: "FaGitAlt" },
        { name: "GitHub", context: "Version Control", icon: "FaGithub" },
        { name: "Figma", context: "UI Prototyping", icon: "FaFigma" },
      ],
    },
  ],
};

export const projectsData = [
  {
    id: 1,
    title: "Watch Store",
    subtitle: "Luxury E-Commerce & Timepiece Showcase",
    description:
      "Responsive watch showcase website built with modern design principles, featuring product displays and smooth animations.",
    overview:
      "A high-end luxury timepiece showcase designed to provide an immersive retail experience. Focused on micro-interactions, responsive fluid grids, and sleek aesthetic visuals tailored for premium horology collectors.",
    image: "/images/watch.webp",
    category: "design",
    tags: ["HTML", "CSS", "Bootstrap"],
    keyFeatures: [
      "Dynamic catalog showcasing luxury horology timepieces",
      "Interactive 3D product showcase view and hover zooms",
      "Fully responsive grid architecture adapted for mobile and desktop",
      "Smooth CSS transitions and custom typography layout"
    ],
    architecture: "Lightweight frontend built with semantic HTML5, modern modular CSS3 variables, and customized Bootstrap grid components.",
    github: "#",
    live: "#",
  },
  {
    id: 2,
    title: "Historical Places Explorer",
    subtitle: "Cultural Heritage & Tourism Portal",
    description:
      "A responsive tourism and cultural exploration website showcasing heritage landmarks categorized across regional zones with immersive visual layouts and modern typography.",
    overview:
      "An educational and tourism discovery portal dedicated to preserving and celebrating cultural heritage monuments. Features regional filtering, historical timelines, and curated architectural photo galleries.",
    image: "/images/historical.webp",
    category: "design",
    tags: ["HTML5", "CSS3", "Bootstrap", "Responsive Design"],
    keyFeatures: [
      "Interactive regional taxonomy to explore landmarks by province/zone",
      "Detailed architectural background and heritage history summaries",
      "High-resolution visual galleries with optimized lazy loading",
      "Cross-browser fluid responsiveness and intuitive travel guide navigation"
    ],
    architecture: "Built with pure semantic HTML5, Bootstrap 5 responsive utility system, and custom CSS design tokens for timeless cultural aesthetic.",
    github: "https://github.com/AbdulWasayAli/Historical-Places",
    live: "https://abdulwasayali.github.io/Historical-Places",
  },
  {
    id: 3,
    title: "ElectroShop — E-Commerce Platform",
    subtitle: "Modern Electronics Store with Client-Side Checkout",
    description:
      "Interactive front-end e-commerce web app featuring category-based product browsing, dynamic cart management, form validation checkout, PDF bill generation, and responsive AOS animations.",
    overview:
      "A feature-rich electronics e-commerce web application engineered with Vanilla JavaScript. Provides real-time cart state management, checkout validation, and client-side printable PDF invoices without requiring heavy frameworks.",
    image: "/images/eletronic.webp",
    category: "design",
    tags: ["JavaScript", "HTML5", "CSS3", "Bootstrap", "AOS", "Client-Side Cart"],
    keyFeatures: [
      "Live shopping cart with item quantity adjustments and instant total calculation",
      "Dynamic product filtering by categories, price range, and specs",
      "Automated client-side PDF invoice generation for completed orders",
      "Robust form input validation with user-friendly error indicators",
      "Scroll-triggered visual reveal animations powered by AOS"
    ],
    architecture: "Engineered using native ES6+ JavaScript modules, LocalStorage state persistence, jsPDF for invoice synthesis, and Bootstrap grid styling.",
    github: "https://github.com/AbdulWasayAli/Electronic-Store",
    live: "https://abdulwasayali.github.io/Electronic-Store/main.html",
  },
  {
    id: 4,
    title: "SwiftShip — Courier Management System",
    subtitle: "Enterprise Logistics & Tracking Suite",
    description:
      "Full-stack logistics and shipment management platform built with PHP & MySQL. Features end-to-end parcel tracking, multi-branch agent workflows, customer consignment management, and secure role-based portals.",
    overview:
      "A comprehensive enterprise shipment dispatch and logistics automation platform. Connects branch operators, delivery riders, and recipients through centralized parcel tracking, barcode tracking numbers, and automated status milestones.",
    image: "/images/courier.webp",
    category: "development",
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap", "CRUD"],
    keyFeatures: [
      "Real-time consignment status tracking via unique tracking numbers",
      "Role-based access control for Admins, Branch Agents, and Dispatch Riders",
      "Automated weight-based shipping rate calculator and receipt generation",
      "Interactive analytics dashboard tracking on-time delivery metrics",
      "Comprehensive CRUD parcel routing and branch-to-branch manifest logs"
    ],
    architecture: "Full-Stack MVC architecture using Object-Oriented PHP, normalized relational MySQL database schemas, secure prepared statements, and Bootstrap UI.",
    github: "https://github.com/AbdulWasayAli/Courier-Management-System",
    live: "#",
  },
  {
    id: 5,
    title: "E-Greetings — Digital Cards Platform",
    subtitle: "Custom Greetings & Automated Email Scheduling",
    description:
      "Enterprise greeting card web app built with ASP.NET Core MVC & EF Core. Features automated SMTP email delivery, Pro subscription tiers, role-based auth, and an analytics-driven admin reporting dashboard.",
    overview:
      "An automated digital greeting and card customization engine. Users can personalize cards for holidays and milestones, schedule delivery dates in advance, and deliver them directly to recipients via high-reliability SMTP mailing queues.",
    image: "/images/E-Greetings.webp",
    category: "development",
    tags: ["ASP.NET Core", "C#", "EF Core", "SQL Server", "SMTP"],
    keyFeatures: [
      "Custom card designer with personalized typography and recipient dedications",
      "Automated background scheduling for scheduled birthday/holiday delivery",
      "Enterprise role management with ASP.NET Core Identity & Pro membership gates",
      "Secure SMTP email integration with HTML card previews",
      "Comprehensive Admin dashboard visualizing card delivery volume and top templates"
    ],
    architecture: "Architected on ASP.NET Core MVC, Entity Framework Core Code-First ORM, Microsoft SQL Server, and Dependency Injection services for SMTP.",
    github: "https://github.com/AbdulWasayAli/Greetings-Project",
    live: "https://greetings.runasp.net/",
  },
  {
    id: 6,
    title: "EventEase",
    subtitle: "Complete Event Lifecycle Management App",
    description:
      "Full-featured event management mobile app built with Flutter and Firebase, delivering an end-to-end event lifecycle for Attendees, Organizers, and Administrators.",
    overview:
      "A cross-platform mobile application designed to simplify event hosting and ticketing. From discovering local hackathons and workshops to live attendee check-in and QR ticket validation, EventEase manages the entire event journey.",
    image: "/images/mobile1.webp",
    category: "mobile",
    tags: ["Flutter", "Dart", "Firebase", "Role-Based Auth"],
    keyFeatures: [
      "Multi-role user authentication supporting Attendees, Hosts, and Super-Admins",
      "Real-time event discovery with category filters, dates, and venue mapping",
      "Instant ticket booking with unique QR codes for on-site check-in",
      "Cloud Firestore real-time synchronization for attendee rosters and seats",
      "Push notifications keeping participants updated on schedule changes"
    ],
    architecture: "Developed with Flutter for cross-platform iOS & Android performance, Dart, Provider/Bloc state management, and Firebase Auth & Cloud Firestore.",
    github: "https://github.com/AbdulWasayAli/EventEast",
    live: "#",
  },
  {
    id: 7,
    title: "CurrenSee",
    subtitle: "Real-Time Multi-Currency Tracker & Converter",
    description:
      "A Flutter currency companion offering real-time exchange rates, instant conversion, rate alerts, market news, and user accounts in a sleek gold-themed UI with dark mode.",
    overview:
      "A sleek fintech mobile application providing travelers, traders, and businesses with instant currency conversion, historical rate trend charts, and customizable rate alerts in an ultra-luxurious gold and dark glass UI.",
    image: "/images/mobile2.webp",
    category: "mobile",
    tags: ["Flutter", "Dart", "REST API", "State Management"],
    keyFeatures: [
      "Live exchange rates for 160+ fiat currencies backed by high-frequency REST APIs",
      "Offline conversion mode with cached daily benchmark rates",
      "Historical rate charts and volatility indicators for major currency pairs",
      "Custom rate threshold alerts notifying users of favorable spikes",
      "Luxury dark mode theme with metallic gold accent design language"
    ],
    architecture: "Built with Flutter & Dart, HTTP client networking, local secure caching with Hive/Shared Preferences, and interactive charting libraries.",
    github: "https://github.com/AbdulWasayAli/Currency-Mobile-Application",
    live: "#",
  },
];



export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Activity", href: "#github-activity" },
  { name: "Contact", href: "#contact" },
];
