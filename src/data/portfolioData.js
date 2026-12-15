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
        { name: "HTML5", level: 90, icon: "FaHtml5" },
        { name: "CSS3", level: 85, icon: "FaCss3Alt" },
        { name: "JavaScript", level: 80, icon: "FaJs" },
        { name: "Bootstrap", level: 85, icon: "FaBootstrap" },
        { name: "React.js", level: 70, icon: "FaReact" },
      ],
    },
    {
      title: "Backend & Data",
      icon: "⚙️",
      skills: [
        { name: "Python", level: 80, icon: "SiPython" },
        { name: "R Programming", level: 70, icon: "SiR" },
        { name: "Node.js", level: 80, icon: "FaNodeJs" },
        { name: "Express.js", level: 75, icon: "SiExpress" },
        { name: "PHP", level: 75, icon: "FaPhp" },
        { name: "Laravel", level: 70, icon: "FaLaravel" },
        { name: "C# / .NET", level: 70, icon: "SiDotnet" },
        { name: "MySQL", level: 75, icon: "SiMysql" },
        { name: "SQL Server", level: 70, icon: "SiMicrosoftsqlserver" },
        { name: "MongoDB", level: 65, icon: "SiMongodb" },
      ],
    },
    {
      title: "Mobile",
      icon: "📱",
      skills: [
        { name: "Dart", level: 75, icon: "SiDart" },
        { name: "Flutter", level: 75, icon: "SiFlutter" },
        { name: "Firebase", level: 70, icon: "SiFirebase" },
      ],
    },
    {
      title: "Tools & Others",
      icon: "🛠️",
      skills: [
        { name: "Git", level: 80, icon: "FaGitAlt" },
        { name: "GitHub", level: 85, icon: "FaGithub" },
        { name: "Figma", level: 70, icon: "FaFigma" },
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
    year: "2024",
    role: "Frontend Developer",
    platform: "Web",
    status: "Completed",
    duration: "2 weeks",
    challenge:
      "Luxury timepieces demand a shopping experience that feels as premium as the product — without heavy libraries slowing the page down.",
    solution:
      "Built a lightweight showcase with a fluid Bootstrap grid, cinematic product imagery, and CSS-only micro-interactions that load instantly.",
    outcome: [
      "Fully responsive product showcase across every breakpoint",
      "Smooth hover and reveal interactions with zero JS overhead",
      "Production-ready semantic markup and optimized image delivery",
    ],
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
    architectureFlow: [
      {
        layer: "Presentation",
        title: "Semantic UI & Grid",
        tech: ["HTML5", "Bootstrap 5"],
        role: "Structures luxury timepiece showcases, collection cards, and responsive product layouts."
      },
      {
        layer: "Styling",
        title: "Design Tokens & CSS3",
        tech: ["CSS3", "Custom Variables"],
        role: "Delivers dark-luxury typography, hover transitions, and consistent spacing across viewports."
      },
      {
        layer: "Delivery",
        title: "Static Asset Pipeline",
        tech: ["Optimized Media", "GitHub Pages"],
        role: "Serves fast-loading product imagery with zero backend overhead."
      }
    ],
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
    year: "2024",
    role: "Frontend Developer",
    platform: "Web",
    status: "Live",
    duration: "3 weeks",
    challenge:
      "Heritage content is scattered and text-heavy, making it difficult for travelers to discover landmarks by region.",
    solution:
      "Designed a visual-first tourism portal where visitors filter landmarks by province, browse curated galleries, and read concise historical summaries.",
    outcome: [
      "Interactive regional taxonomy for faster landmark discovery",
      "Optimized galleries with lazy-loaded imagery",
      "Cross-browser, fully responsive travel guide",
    ],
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
    architectureFlow: [
      {
        layer: "Structure",
        title: "Semantic Content Layer",
        tech: ["HTML5", "ARIA Landmarks"],
        role: "Organizes historical site narratives, timelines, and heritage galleries cleanly."
      },
      {
        layer: "Layout",
        title: "Responsive Grid System",
        tech: ["Bootstrap 5", "CSS3"],
        role: "Adapts multi-column heritage cards seamlessly across mobile, tablet, and desktop."
      },
      {
        layer: "Navigation",
        title: "Curated Discovery Flow",
        tech: ["Anchor Routing", "Smooth Scroll"],
        role: "Enables effortless browsing between regional landmarks and historical eras."
      }
    ],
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
    year: "2025",
    role: "Frontend Developer",
    platform: "Web",
    status: "Live",
    duration: "4 weeks",
    challenge:
      "Small electronics retailers need a complete cart and checkout flow without the cost of maintaining a backend.",
    solution:
      "Engineered a client-side commerce experience with persistent cart state, category filtering, checkout validation, and automated PDF invoices.",
    outcome: [
      "Cart state persists across reloads with LocalStorage",
      "Automated client-side PDF invoice generation",
      "Accessible validation feedback during checkout",
    ],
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
    architectureFlow: [
      {
        layer: "UI & Motion",
        title: "Storefront & AOS",
        tech: ["HTML5", "Bootstrap", "AOS"],
        role: "Renders product catalogs, category filters, and scroll-triggered entrance animations."
      },
      {
        layer: "State & Logic",
        title: "ES6+ Cart Engine",
        tech: ["JavaScript ES6+", "LocalStorage"],
        role: "Manages cart items, quantity updates, and persistent checkout state client-side."
      },
      {
        layer: "Output",
        title: "Invoice Synthesis",
        tech: ["jsPDF", "DOM Print"],
        role: "Generates downloadable PDF order receipts directly in the browser."
      }
    ],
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
    year: "2025",
    role: "Full-Stack Developer",
    platform: "Web",
    status: "Completed",
    duration: "6 weeks",
    challenge:
      "Branch operators, riders, and recipients all needed one shared source of truth for parcel status.",
    solution:
      "Built a PHP and MySQL logistics platform with role-based portals, unique tracking numbers, and automated status milestones.",
    outcome: [
      "Role-based access for admins, agents, and riders",
      "Trackable consignments with branch-to-branch manifests",
      "Analytics tracking on-time delivery performance",
    ],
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
    architectureFlow: [
      {
        layer: "Client",
        title: "Role-Based Dashboards",
        tech: ["Bootstrap", "HTML5/CSS3"],
        role: "Provides separate portals for Customers, Agents, and Admins to track shipments."
      },
      {
        layer: "Controller",
        title: "OOP PHP MVC Layer",
        tech: ["PHP", "Session Auth"],
        role: "Handles parcel booking, status transitions, and role-based access control."
      },
      {
        layer: "Database",
        title: "Relational MySQL",
        tech: ["MySQL", "Prepared Statements"],
        role: "Stores normalized shipment, user, and tracking history records securely."
      }
    ],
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
    year: "2025",
    role: "Full-Stack Developer",
    platform: "Web",
    status: "Live",
    duration: "8 weeks",
    challenge:
      "Sending personalized greetings at the right moment is easy to forget and hard to automate reliably.",
    solution:
      "Created an ASP.NET Core platform with card personalization, scheduled SMTP delivery, Pro memberships, and an analytics dashboard.",
    outcome: [
      "Automated scheduled card delivery",
      "Identity-based roles and membership management",
      "Delivery analytics for administrators",
    ],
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
    architectureFlow: [
      {
        layer: "View",
        title: "Razor & Bootstrap UI",
        tech: ["Razor Views", "CSS3"],
        role: "Delivers interactive card customization, template previews, and scheduling forms."
      },
      {
        layer: "Application",
        title: "ASP.NET Core MVC",
        tech: ["C#", ".NET Core", "DI"],
        role: "Orchestrates request routing, validation, and injected SMTP email scheduling."
      },
      {
        layer: "Data",
        title: "EF Core & SQL Server",
        tech: ["EF Core", "SQL Server"],
        role: "Persists user templates, recipient lists, and scheduled delivery jobs via Code-First ORM."
      }
    ],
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
    year: "2025",
    role: "Flutter Developer",
    platform: "iOS & Android",
    status: "Completed",
    duration: "6 weeks",
    challenge:
      "Organizers juggle discovery, ticketing, and on-site check-in across disconnected tools.",
    solution:
      "Delivered a Flutter app with multi-role auth, real-time event discovery, QR ticketing, and push notifications.",
    outcome: [
      "End-to-end event lifecycle in a single app",
      "QR tickets for fast on-site check-in",
      "Real-time attendee rosters on Cloud Firestore",
    ],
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
    architectureFlow: [
      {
        layer: "UI Layer",
        title: "Flutter Cross-Platform",
        tech: ["Flutter", "Dart"],
        role: "Renders 60fps native-feel event feeds, ticket passes, and organizer dashboards."
      },
      {
        layer: "State",
        title: "Provider / Bloc",
        tech: ["Provider", "Bloc"],
        role: "Separates business logic from UI for predictable event booking and RSVP updates."
      },
      {
        layer: "Backend",
        title: "Firebase Cloud Suite",
        tech: ["Firebase Auth", "Cloud Firestore"],
        role: "Handles real-time event sync, user authentication, and attendee management."
      }
    ],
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
    year: "2025",
    role: "Flutter Developer",
    platform: "iOS & Android",
    status: "Completed",
    duration: "4 weeks",
    challenge:
      "Travelers need fast, offline-friendly currency conversion without the clutter of heavy finance apps.",
    solution:
      "Built a gold-themed Flutter tracker with live rates, cached offline conversion, threshold alerts, and historical charts.",
    outcome: [
      "Live exchange rates for 160+ currencies",
      "Offline conversion with cached benchmark rates",
      "Custom alerts for favorable rate spikes",
    ],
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
    architectureFlow: [
      {
        layer: "UI & Charts",
        title: "Flutter & Trend Graphs",
        tech: ["Flutter", "Dart"],
        role: "Displays live multi-currency conversion cards and interactive historical rate charts."
      },
      {
        layer: "Networking",
        title: "REST API Client",
        tech: ["HTTP Client", "JSON"],
        role: "Fetches real-time exchange rates with clean error handling and fallback states."
      },
      {
        layer: "Local Cache",
        title: "Offline Persistence",
        tech: ["Hive", "SharedPreferences"],
        role: "Caches latest rates locally so conversions still work seamlessly offline."
      }
    ],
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
