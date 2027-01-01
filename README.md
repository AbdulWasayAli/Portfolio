# Abdul Wasay Ali — Software Engineer & Mobile App Developer Portfolio

A high-performance developer portfolio and personal engineering platform built with **React 19**, **Vite 8**, **React Router v7**, **Framer Motion**, and **CSS Modules**. Designed with an authoritative executive aesthetic (Silicon Valley standard), luxury glassmorphic surfaces, fluid micro-interactions, an interactive AI companion widget, light/dark mode systems, dedicated **Engineering Case Study Pages (`/project/:id`)**, a branded animated **404 page**, production-ready SPA routing on Vercel, and clean modular architecture.

<p align="center">
  <img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/React_Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white" alt="React Router 7" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion 12" />
  <img src="https://img.shields.io/badge/Google_Gemini-AI_Chat-8E75B2?style=flat-square&logo=googlegemini&logoColor=white" alt="Google Gemini AI Chat" />
  <img src="https://img.shields.io/badge/PWA-Ready-5A0FC8?style=flat-square&logo=pwa&logoColor=white" alt="PWA Ready" />
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Deployed on Vercel" />
</p>

---

## 🌐 Live Demo & Repository
- **Live Website:** [https://abdulwasayali.vercel.app/](https://abdulwasayali.vercel.app/)
- **GitHub Repository:** [https://github.com/AbdulWasayAli/Portfolio](https://github.com/AbdulWasayAli/Portfolio)
- **Developer:** Abdul Wasay Ali ([@AbdulWasayAli](https://github.com/AbdulWasayAli))
- **Deployment Platform:** Vercel

<p align="center">
  <img src="public/images/og-preview.jpg" alt="Abdul Wasay Ali — Software Engineer Portfolio Preview" width="100%" />
</p>

---

## 📸 Interface Preview

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/hero-dark.jpg" alt="Hero section with the 3D lanyard ID badge in dark mode" width="100%" />
      <br />
      <sub><b>Hero &amp; Lanyard ID Badge</b> — Dark Mode</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/hero-light.jpg" alt="Hero section with the 3D lanyard ID badge in light mode" width="100%" />
      <br />
      <sub><b>Hero &amp; Lanyard ID Badge</b> — Light Mode</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/ai-chat-welcome.jpg" alt="Wasay AI chat panel welcome state with starter topic cards" width="100%" />
      <br />
      <sub><b>Wasay AI</b> — Welcome State &amp; Starter Topics</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/ai-chat-conversation.jpg" alt="Wasay AI chat panel showing a grounded conversation with an action pill" width="100%" />
      <br />
      <sub><b>Wasay AI</b> — Grounded Answer &amp; Auto-Navigation</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/case-study-eventease.jpg" alt="EventEase project case study page with phone showcase mockup" width="100%" />
      <br />
      <sub><b>Engineering Case Study</b> — EventEase</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/mobile-hero.jpg" alt="Mobile hero view showing the lanyard badge and primary calls to action" width="42%" />
      <br />
      <sub><b>Mobile Hero</b> — Responsive Layout</sub>
    </td>
  </tr>
</table>

---

## ⚡ Key Features

- **Interactive 3D Lanyard ID Badge & QR Résumé:** Machined satin-bronze clasp + woven ribbon holding a draggable, momentum-driven 3D ID card whose back reveals a scannable QR that downloads and opens the CV.
- **Wasay AI Companion:** Bilingual (English / Roman Urdu) Gemini-powered assistant with grounded portfolio answers, starter topic cards, smart auto-navigation, project mini-cards, and a native mobile bottom sheet.
- **Deep Engineering Case Studies (`/project/:id`):** Full writeups with interactive architecture layers, device showcase mockups with click-to-zoom lightbox, and theme-aware pagination.
- **Balanced Satin-Bronze Design System:** Single restrained bronze accent, obsidian glass surfaces, atmospheric blueprint backdrop, light/dark themes, and motion tuned for `prefers-reduced-motion`.
- **Production-Grade Delivery:** React 19 + Vite 8, Vercel SPA rewrites, PWA manifest/service worker, SEO/Open Graph/JSON-LD metadata, WebP asset pipeline, and route-aware splash intro.

<details>
<summary><b>Explore the full component engineering breakdown (14 modules)</b></summary>

<br />

### 1. Smart Auto-Hide Floating Squircle Navigation (`Navbar`)
- Floating capsule navigation bar (`border-radius: 20px`, `min-height: 70px`, `max-width: 1020px`).
- **Smart Scroll Behavior:** Automatically and smoothly hides on scroll-down to provide an immersive, distraction-free reading experience, and reveals instantly on scroll-up.
- Active section indicator features a subtle gradient line that transitions smoothly across navigation items.
- Refined brand mark: solid satin-bronze squircle with a crisp white **W** monogram, subtle hover sheen, and clean **Wasay** wordmark set in Outfit.
- Interactive **Minimalist Glassmorphic Theme Toggle** with crisp Lucide Moon and Sun icons and smooth spring transitions.
- Responsive navigation drawer for mobile devices.

### 2. Interactive Morphing Floating Controls (`FloatingControls`)
- **WhatsApp Morphing Button:** Starts as a compact circular button (`48px`) showing only the official WhatsApp SVG icon. On hover, it expands into a full pill revealing "WhatsApp" text with fluid spring physics (`Framer Motion`).
- **Let's Connect Morphing Button:** Circular button displaying a chat bubble icon that expands into a pill with "Let's Connect" text on hover.
- **Stacked Floating Layout:** Both actions stay fixed in the bottom-right corner as compact `48px` pills with smooth spring transitions and accessible labels.

### 3. Interactive 3D Cyber Companion & AI Chat (`FloatingRobot`)
- **Interactive 3D Robot Mascot:** Features 3D head tilting, real-time mouse coordinate eye-tracking, antenna, core reactor glow, and reactive blinking animations.
- **Bilingual & Context-Aware AI Engine (`/api/chat`):** Powered by Google Gemini (`gemini-3.5-flash-lite`). Responds accurately in pure English or Roman Urdu matching the user's input language, with grounded knowledge of Abdul Wasay's skills, Aptech academics, 10Pearls MERN stack internship, and projects.
- **Branded Chat Window:** Ultra-luxurious obsidian glass modal styled with subtle borders and Wasay's geometric "W" brand logo in the header and message bubbles. Opens on a guided welcome state with a hero brand orb, headline, and a 2-column starter topic grid (title + hint + icon) instead of an empty chat area.
- **Smart Auto-Navigation ("Hand-to-Hand Landing"):** Asking about any section (`about`, `experience`, `skills`, `projects`, `github-activity`, `contact`) or specific project (`/project/1`–`/project/7`) triggers both a grounded reply and automatic smooth scrolling/navigation. Stays open on desktop and auto-closes on mobile (`<= 768px`), with clickable satin-bronze jump pills and direct case-study mini cards.
- **Clean Quick Chips:** Starter cards hand off to a compact quick-action chip bar once the conversation begins, equipped with crisp Lucide SVG icons (`Zap`, `FolderGit2`, `Cpu`, `Briefcase`, `PhoneCall`).

### 4. Direct Client Contact Channel & Validation UX (`Contact`)
- Direct message transmission using `@emailjs/browser` connected to developer email credentials.
- **Executive Validation UX:** Form inputs highlight with clean crimson red borders and subtle rings upon validation errors, giving instant visual feedback.
- **Harmonized Contact Cards:** Clean Obsidian and Pure White luxury cards with theme-harmonized luxury icons for email, WhatsApp, and location.
- **Human-Centric Delivery Dialog:** Elegant modal confirming message dispatch with clean typography and zero AI-template clichés.

### 5. Dedicated Project Case Studies (`/project/:id`)
- Deep engineering writeups replacing shallow popups using React Router v7.
- **Single-Accent Theme System:** A restrained Balanced Satin Bronze accent (`#8a5a2b` light / `#c08a52` dark) reserved for the brand mark, primary CTAs, active navigation, highlighted words, and hover/focus states; cards, icon tiles, tags, and surfaces stay neutral for a calm, executive look.
- **Icon-Led Section Headings:** Clean, scannable sections — *Project Overview*, *The Challenge*, *The Solution*, *Key Features & Deliverables*, *Architecture & Tech Stack*, and *Outcome & Impact* — each with a consistent 40px rounded icon tile.
- **Always-Visible Content:** Case-study sections render immediately with no scroll-gated opacity, so every part of the page is readable from load.
- **Interactive Architecture Flow (`ArchitectureFlow`):** Clickable layer cards reveal each layer's role and technology stack, fully themed via shared CSS variables in both light and dark modes.
- **Showcase Stage:** Responsive browser-window mockup for web projects and phone-bezel mockup for mobile apps, with a click-to-zoom lightbox (`Esc` to close) rendered via React portal above the navigation bar.
- **Direct Navigation:** Previous/next project pagination, Back to Projects button, and a sticky translucent top bar with brand link and theme-aware surfaces.

### 6. Branded Animated 404 Page (`NotFound`)
- Shares the site-wide `AtmosphericBackground` and a glass card built entirely from theme tokens for seamless dark and light mode support.
- Displays a styled `4 [ring] 4` mark and a glossy pushpin medallion composed with the Lucide `Pin` icon (filled head, radial highlight, inset shadows).
- **Hanging-Note Motion:** The card drops in from the top over 1.7s, then settles through quick left-right damped swings that slow down and rest at center (`0deg`) — no endless idle sway.
- Focused recovery action: a single **Back to Home** button; `prefers-reduced-motion` disables the animation.
- Rendered automatically for unknown routes (`*`) and invalid project IDs passed to `/project/:id`.

### 7. Career & Educational Track (`Experience`)
- **10Pearls Shine Internship Program (Cohort 10):** Production MERN stack engineering track.
- **Diploma in Software Engineering:** 3-year comprehensive track at Aptech Computer Education (2024 — 2027).
- **Theme-Adaptive Nodes:** Crisp pure white ceramic timeline nodes with antique bronze icons in Light Mode and obsidian nodes in Dark Mode.

### 8. Giant Interactive Spotlight Brand Banner (`InteractiveBrandBanner`)
- Bold typography (**ABDUL WASAY ALI**) illuminated by an interactive cursor spotlight reveal.
- Themed with the single Balanced Satin Bronze gradient accent (`#e8c896 → #c08a52 → #9a6633` in dark mode and `#8a5a2b → #6f4520` in light mode).

### 9. Luxury Atmospheric Background & Premium Brand Intro
- **Atmospheric Background:** Multi-emitter soft ambient glow spots paired with a crisp `72px` architectural blueprint grid (`0.06` contrast in dark mode) for a calm, distraction-free backdrop.
- **Premium Splash Intro:** ~4.2s first-visit brand reveal (`3.5s` reveal + hold, `0.7s` curtain slide-up exit) — satin-bronze monogram with sheen, staggered wordmark, role line and slim center-out bronze loader. Click anywhere or press `Esc`, `Enter`, or `Space` to skip; skipped entirely for `prefers-reduced-motion` users.
- **Hanging Lanyard ID Badge (`LanyardBadge`):** A machined satin-bronze clasp with an engraved "AW" mark and a woven obsidian-bronze ribbon (diagonal twill texture, stitched selvedge edges and a repeating jacquard "WASAY" wordmark) suspend a 3D flip ID card beside the hero copy — portrait front, back with a ghosted satin-bronze "AW" monogram watermark and a scannable résumé QR (`cv.html`) that opens a launcher page to download the CV and open the PDF. On desktop the card tilts toward the cursor, and it can be grabbed and dragged sideways (or tapped/clicked) to rotate and flip in real time, with the whole lanyard (ribbon, clasp and card) swinging from its ceiling anchor while held and settling back on release with momentum-driven inertia and overshoot; when left alone it auto-flips every 7s, pauses while hovered or keyboard-focused, and becomes a static card with manual flip for `prefers-reduced-motion` users.
- **Session-Aware Routing:** Uses `sessionStorage` so the splash plays once per browser session, and returning from Case Studies (`Back to Projects`) skips the splash and scrolls directly to `#projects`.

### 10. Real-Time GitHub Activity Telemetry (`GitHubStats`)
- Live 1-year contribution graph rendered via `react-activity-calendar` with a theme-aware palette (GitHub greens in Light Mode, vibrant emerald tones in Dark Mode).
- GitHub REST API metrics (stars, repositories) and contribution data fetched with resilient multi-source fallback and local caching when API rate limits are hit.

### 11. Performance & Asset Optimization (WebP Pipeline)
- Project media assets, showcase banners, and profile visuals optimized in next-generation **WebP** format.
- The hero portrait (`/images/my-picture.webp`) is preloaded with `fetchpriority="high"` so it is ready the instant the splash curtain lifts.
- Substantial reduction in total media payload, ensuring fast Largest Contentful Paint (LCP) and smooth 60fps rendering across desktop and mobile devices.

### 12. Hardware-Accelerated Real-Time Scroll Progress Indicator
- Top reading progress line upgraded to Framer Motion's `useScroll` and `useSpring` with GPU-accelerated `transform: scaleX(...)`.
- Delivers zero-lag, jitter-free real-time progress tracking perfectly synchronized with user scroll velocity.

### 13. Mobile-First Responsive Architecture, PWA & SPA Routing
- **Mobile-Optimized Views:** Single-column Contact grid, 2-column compact mobile Footer, vertical-only scroll reveals on mobile (`overflow-x: hidden`), and a native-style `85vh` bottom-sheet AI chat modal (`z-index: 10001`).
- **Progressive Web App (PWA):** Configured with `manifest.json`, lightweight network-first `sw.js`, and Open Graph / Twitter Card meta tags (`og-preview.jpg?v=7`) for rich link previews on WhatsApp, LinkedIn, and Google Search.
- **Vercel SPA Rewrites (`vercel.json`):** A single rewrite rule sends all non-API paths to `/index.html`, so direct visits to client routes (e.g. `/project/2`) and unknown URLs (e.g. `/project/2dsd`) load the SPA correctly and render the branded 404 page, while `/api/chat` continues to hit the serverless function.

### 14. Interactive 3D Lanyard ID Badge (`Hero / LanyardBadge`)
- **Physical Woven Lanyard & Satin-Bronze Hardware:** A hanging ID card suspended from a textured woven ribbon with subtle motif detailing and bronze clasp hardware that swings dynamically alongside the card while dragging.
- **Momentum-Driven Swing Inertia:** Releasing the card after dragging triggers smooth damped pendulum inertia before settling naturally at rest.
- **Drag or Tap to Flip:** Smoothly flips in 3D between the front portrait card (with an embossed satin-bronze **AW** monogram) and a clean scannable **QR code back** (`resumeQrPath.js`) linking directly to download and open the CV.

</details>

---

## 🛠️ Complete Tech Stack & Dependencies

### Dependencies (`package.json`)
| Package | Version | Purpose |
|---|---|---|
| **react** | `^19.2.7` | UI library for component architecture |
| **react-dom** | `^19.2.7` | React DOM rendering layer |
| **react-router-dom** | `^7.18.1` | Client-side routing (`/`, `/project/:id`) |
| **framer-motion** | `^12.42.2` | Fluid spring physics, layout animations & transitions |
| **@emailjs/browser** | `^5.0.3` | Client-side email dispatch engine |
| **lucide-react** | `^1.61.0` | Crisp vector icons system |
| **react-activity-calendar** | `^3.2.1` | Theme-aware GitHub contribution activity calendar |

### Dev Dependencies
| Package | Version | Purpose |
|---|---|---|
| **vite** | `^8.1.1` | Next-generation frontend tooling and bundler |
| **@vitejs/plugin-react** | `^6.0.3` | Official Babel-based React Fast Refresh plugin |
| **oxlint** | `^1.71.0` | High-speed Rust-based JavaScript & JSX code linter |
| **@types/react** | `^19.2.17` | TypeScript definitions for React |
| **@types/react-dom** | `^19.2.3` | TypeScript definitions for React DOM |

---

## 💼 Projects Featured in Portfolio

All projects are loaded directly from `src/data/portfolioData.js` and link to dedicated case study pages:

1. **Watch Store** *(Frontend / Design)*
   - **Stack:** HTML5, CSS3, Bootstrap
   - **Highlights:** Luxury timepiece showcase featuring product displays and responsive layouts.

2. **Historical Places Explorer** *(Frontend / Tourism)*
   - **Stack:** HTML5, CSS3, Bootstrap 5, Responsive Design
   - **Highlights:** Tourism discovery portal celebrating heritage monuments categorized by regional zones.
   - **Repo:** [github.com/AbdulWasayAli/Historical-Places](https://github.com/AbdulWasayAli/Historical-Places)

3. **ElectroShop — E-Commerce Platform** *(Frontend Web)*
   - **Stack:** JavaScript (ES6+), HTML5, CSS3, Bootstrap, AOS, LocalStorage
   - **Highlights:** Category filtering, dynamic client-side cart logic, form-validated checkout, and printable PDF invoices.
   - **Repo:** [github.com/AbdulWasayAli/Electronic-Store](https://github.com/AbdulWasayAli/Electronic-Store)

4. **SwiftShip — Courier Management System** *(Full-Stack Web)*
   - **Stack:** PHP, MySQL, JavaScript, Bootstrap, CRUD Workflows
   - **Highlights:** Logistics platform with parcel tracking, multi-branch agent workflows, and role-based authentication.
   - **Repo:** [github.com/AbdulWasayAli/Courier-Management-System](https://github.com/AbdulWasayAli/Courier-Management-System)

5. **E-Greetings — Digital Cards Platform** *(Full-Stack Web)*
   - **Stack:** ASP.NET Core MVC, C#, EF Core, SQL Server, SMTP
   - **Highlights:** Digital cards portal with scheduled SMTP email delivery, subscription tiers, and admin reports.
   - **Repo:** [github.com/AbdulWasayAli/Greetings-Project](https://github.com/AbdulWasayAli/Greetings-Project)

6. **EventEase** *(Mobile App)*
   - **Stack:** Flutter, Dart, Firebase, Role-Based Auth
   - **Highlights:** Full-lifecycle event management system with Attendee, Organizer, and Admin portals.
   - **Repo:** [github.com/AbdulWasayAli/EventEast](https://github.com/AbdulWasayAli/EventEast)

7. **CurrenSee** *(Mobile App)*
   - **Stack:** Flutter, Dart, REST API, State Management
   - **Highlights:** Real-time multi-currency converter, exchange rate trends, alerts, and gold-themed dark UI.
   - **Repo:** [github.com/AbdulWasayAli/Currency-Mobile-Application](https://github.com/AbdulWasayAli/Currency-Mobile-Application)

---

## 📐 Project Architecture & Directory Structure

```bash
portfolio-react/
├── docs/
│   └── screenshots/               # Curated README interface previews (optimized JPEG)
├── public/
│   ├── images/
│   │   ├── og-preview.jpg         # High-definition 1919x1079 (16:9) social preview card (WhatsApp/LinkedIn)
│   │   ├── logo-mark.svg          # Satin Bronze W monogram favicon (SVG)
│   │   ├── logo-192.png           # PWA icon (192)
│   │   ├── logo-512.png           # PWA icon (512)
│   │   ├── logo-touch-icon.png    # Apple touch icon (180)
│   │   ├── 10pearls-logo.png      # Experience timeline company badge
│   │   ├── theme_w_logo.png       # Legacy brand icon asset (PNG)
│   │   ├── theme_w_logo.webp      # Legacy brand icon asset (WebP)
│   │   └── *.webp                 # Optimized WebP project screenshots & portrait
│   ├── manifest.json              # PWA web app manifest
│   ├── resume.pdf                 # Curriculum Vitae (PDF)
│   ├── robots.txt                 # Search engine crawler directives
│   ├── sitemap.xml                # XML sitemap for SEO
│   └── sw.js                      # Lightweight PWA service worker
├── src/
│   ├── components/
│   │   ├── About/                 # Bio, stats grid & profile visual
│   │   ├── AtmosphericBackground/ # Ambient glow spots & fine grid backdrop
│   │   ├── Contact/               # Contact cards, form with EmailJS & animated modal
│   │   ├── Experience/            # Work experience & educational timeline
│   │   ├── FloatingControls/      # Quick WhatsApp & Connect morphing pill buttons
│   │   ├── FloatingRobot/         # Interactive 3D companion, AI chat & smart auto-navigation
│   │   ├── Footer/                # Social badges, quick links, contact info & Back to Top
│   │   ├── GitHubStats/           # Real-time GitHub contribution calendar & terminal
│   │   ├── Hero/                  # Playfair Display headline, LanyardBadge (3D ID + QR), status deck, CV preview & CTAs
│   │   ├── InteractiveBrandBanner/# Giant spotlight typography banner
│   │   ├── Navbar/                # Floating squircle navbar with sliding active indicator & theme toggle
│   │   ├── Projects/              # Project grid, filters, 3D tilt cards & ArchitectureFlow diagram
│   │   ├── Skills/                # Categorized skills matrix with tailored SVG badges
│   │   └── SplashScreen/          # Premium brand intro (once per session; skipped for reduced motion)
│   ├── context/
│   │   └── ThemeContext.jsx       # Global dark/light theme state provider (zero-lag switch)
│   ├── data/
│   │   └── portfolioData.js       # Single Source of Truth (Bio, Skills, Projects, Contacts)
│   ├── pages/
│   │   ├── ProjectDetail.jsx      # Project case study page with click-to-zoom lightbox
│   │   ├── ProjectDetail.module.css # Themed case-study layout, showcase mockups & lightbox
│   │   ├── NotFound.jsx           # Branded 404 page with hanging-note animation
│   │   └── NotFound.css           # 404 glass card, pin medallion & reduced-motion rules
│   ├── styles/
│   │   ├── globals.css            # CSS resets, utility animations & scroll progress bar
│   │   └── variables.css          # Color tokens, glassmorphic variables & theme radii
│   ├── App.jsx                    # Application routes, layout & progress bar
│   ├── main.jsx                   # React 19 entry point
│   └── index.css                  # Base stylesheet & instant theme-switch helper
├── api/
│   └── chat.js                    # Vercel Serverless Function (Google Gemini AI)
├── .oxlintrc.json                 # Oxlint configuration
├── index.html                     # HTML entry point (SEO, Open Graph, JSON-LD, Fonts)
├── package.json                   # Dependencies & scripts
├── vercel.json                    # SPA rewrite rule (non-API routes → /index.html)
├── vite.config.js                 # Vite build configurations
└── README.md                      # Comprehensive documentation
```

---

## ⚙️ Getting Started (Run Locally)

### 1. Prerequisites
- **Node.js**: `^20.19.0` or `>=22.12.0` (required by Vite 8)
- **npm**: `v9.0.0` or higher

### 2. Clone & Install
```bash
# Clone the repository
git clone https://github.com/AbdulWasayAli/Portfolio.git

# Navigate into project directory
cd Portfolio

# Install dependencies
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 4. Build for Production
```bash
npm run build
```
Creates an optimized, minified production build inside the `dist/` directory.

### 5. Run Lint Check
```bash
npm run lint
```

### 6. Deploying to Vercel
- The repo is deployed on Vercel with the Vite preset (output directory `dist`).
- `vercel.json` rewrites all paths except `/api/*` to `/index.html`, enabling client-side routing and the custom 404 page on direct URL visits while keeping `/api/chat` as a serverless function.

---

## 📬 Contact & Connect

- **Developer:** Abdul Wasay Ali
- **Email:** [wasay3105@gmail.com](mailto:wasay3105@gmail.com)
- **Phone / WhatsApp:** [+92 3110214934](https://wa.me/923110214934)
- **Location:** C Area, Liaquatabad, Karachi, Pakistan
- **LinkedIn:** [Abdul Wasay Ali](https://www.linkedin.com/in/abdul-wasay-ali-295480256/)
- **GitHub:** [@AbdulWasayAli](https://github.com/AbdulWasayAli)
- **Twitter (X):** [@AbdulWasayAli09](https://x.com/AbdulWasayAli09)
- **Instagram:** [@abdulwasayali09](https://www.instagram.com/abdulwasayali09)

---

*If you find this project inspiring, please consider starring the repository on [GitHub](https://github.com/AbdulWasayAli/Portfolio).*
