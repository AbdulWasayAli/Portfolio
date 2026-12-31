import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowUp, ArrowUpRight, Sparkles, X, ExternalLink, Zap, FolderGit2, Cpu, Briefcase, PhoneCall } from 'lucide-react';
import styles from './FloatingRobot.module.css';

// Maps user queries or quick-chip keys to a portfolio section or case study route
function resolveNavigationAction(queryText, directKey) {
  const q = (queryText || '').toLowerCase().trim();

  // Direct quick-chip keys
  if (directKey === 'pitch') return { label: 'View About Section', sectionId: 'about' };
  if (directKey === 'experience') return { label: 'View Experience & Education', sectionId: 'experience' };
  if (directKey === 'projects') return { label: 'View All Projects', sectionId: 'projects' };
  if (directKey === 'skills') return { label: 'View Skills Matrix', sectionId: 'skills' };
  if (directKey === 'hire' || directKey === 'contact') return { label: 'Go to Contact', sectionId: 'contact' };

  // Specific project case study routes
  if (q.includes('watch')) return { label: 'Open Watch Store Case Study', route: '/project/1' };
  if (q.includes('historical') || q.includes('heritage') || q.includes('tourism')) return { label: 'Open Historical Places', route: '/project/2' };
  if (q.includes('electro') || q.includes('ecommerce') || q.includes('e-commerce')) return { label: 'Open ElectroShop Case Study', route: '/project/3' };
  if (q.includes('swiftship') || q.includes('courier') || q.includes('logistics')) return { label: 'Open SwiftShip Case Study', route: '/project/4' };
  if (q.includes('e-greeting') || q.includes('greeting') || q.includes('card')) return { label: 'Open E-Greetings Case Study', route: '/project/5' };
  if (q.includes('eventease') || q.includes('eventeast') || q.includes('event')) return { label: 'Open EventEase Case Study', route: '/project/6' };
  if (q.includes('currensee') || q.includes('currency')) return { label: 'Open CurrenSee Case Study', route: '/project/7' };

  // Section intents
  if (q.includes('github') || q.includes('activity') || q.includes('contribution') || q.includes('commit') || q.includes('repo')) {
    return { label: 'View GitHub Activity', sectionId: 'github-activity' };
  }
  if (q.includes('intern') || q.includes('10pearl') || q.includes('role') || q.includes('experience') || q.includes('education') || q.includes('study') || q.includes('aptech') || q.includes('diploma') || q.includes('degree') || q.includes('parhai') || q.includes('job')) {
    return { label: 'View Experience & Education', sectionId: 'experience' };
  }
  if (q.includes('project') || q.includes('work') || q.includes('build') || q.includes('app') || q.includes('portfolio')) {
    return { label: 'View All Projects', sectionId: 'projects' };
  }
  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('language') || q.includes('flutter') || q.includes('react') || q.includes('mern') || q.includes('node') || q.includes('python') || q.includes('hunar')) {
    return { label: 'View Skills Matrix', sectionId: 'skills' };
  }
  if (q.includes('hire') || q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('whatsapp') || q.includes('reach') || q.includes('call') || q.includes('rabta') || q.includes('freelance') || q.includes('available')) {
    return { label: 'Go to Contact', sectionId: 'contact' };
  }
  if (q.includes('about') || q.includes('who') || q.includes('pitch') || q.includes('kaun') || q.includes('intro')) {
    return { label: 'View About Section', sectionId: 'about' };
  }

  return null;
}

// Wasay brand geometric 'W' — matches navbar logo mark
function BrandLogoSvg({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block' }}
      aria-hidden="true"
    >
      <path
        d="M7 9.5L12.25 22.5L16 14.2L19.75 22.5L25 9.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FloatingRobot() {
  const navigate = useNavigate();
  const location = useLocation();
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [eyePos, setEyePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [messages, setMessages] = useState([]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const robotRef = useRef(null);
  const chatEndRef = useRef(null);

  // Clean, professional quick interactive chips with proper Lucide SVG icons
  const quickQuestions = [
    { label: '30s Pitch', desc: 'Quick intro', icon: Zap, query: 'pitch' },
    { label: 'Current Role', desc: 'Internship & study', icon: Briefcase, query: 'experience' },
    { label: 'Top Projects', desc: 'Featured builds', icon: FolderGit2, query: 'projects' },
    { label: 'Tech Stack', desc: 'Flutter · MERN', icon: Cpu, query: 'skills' },
    { label: 'Hire Wasay', desc: 'Availability', icon: Sparkles, query: 'hire' },
    { label: 'Direct Contact', desc: 'Email & socials', icon: PhoneCall, query: 'contact' },
  ];
  const isWelcome = messages.length === 0 && !isTyping;

  const botResponses = {
    pitch: {
      text: "⚡ **Abdul Wasay Ali in 30 Seconds:**\nA versatile **Software Engineer & Mobile App Developer** based in Karachi. He crafts high-performance web applications using **React & Modern Full-Stack** and cross-platform mobile apps with **Flutter & Dart**. Passionate about clean code, scalable architecture, and cutting-edge user experiences.",
    },
    experience: {
      text: "💼 **Current Role & Experience:**\n• **MERN Stack Intern @ 10Pearls Pakistan** (Nov 2026 — Present, Remote)\n  Selected for the competitive **10Pearls Shine Internship Program 2026 (Cohort 10)**, building scalable web platforms with **Node.js, Express.js, React.js, and MongoDB**.\n\n🎓 **Education:**\n• **Diploma in Software Engineering:** Aptech Computer Education (2024 — 2027)\n• **Intermediate in Computer Science:** SBTE (2026 — 2027)\n• **Matriculation (Science):** Dehli Government Boys School (2020 — 2021)",
    },
    skills: {
      text: "Abdul Wasay specializes in **Full-Stack, Mobile & Data Engineering**:\n• **Frontend:** React.js, JavaScript (ES6+), Modern Responsive CSS, Framer Motion\n• **Mobile:** Flutter, Dart, Cross-Platform Mobile Apps, State Management\n• **Backend & APIs:** Python (Flask), Node.js (Express), PHP (Laravel), C# / .NET\n• **Databases & Tools:** MySQL, MongoDB, Firebase, Git & GitHub, Vite",
    },
    hire: {
      text: "✅ **Yes, absolutely!** Abdul Wasay is actively available for:\n• Full-time Software Engineering roles\n• High-impact Contract & Freelance projects\n• Startup MVPs & Mobile App builds\n\nDirect WhatsApp: **+92 3110214934** | Email: **wasay3105@gmail.com**",
    },
    contact: {
      text: "Connect directly with Wasay:\n• 📧 **Email:** wasay3105@gmail.com\n• 📱 **WhatsApp:** +92 3110214934\n• 💼 **LinkedIn:** linkedin.com/in/abdul-wasay-ali-295480256/\n• 🐙 **GitHub:** github.com/AbdulWasayAli",
    },
    projects: {
      text: "Here are some of Abdul Wasay's highlighted builds. You can click to explore them directly:",
      projects: [
        {
          name: "Watch Store",
          tag: "Luxury Horology Showcase",
          tech: "HTML5 • CSS3 • Bootstrap",
          link: "/project/1",
        },
        {
          name: "EventEase",
          tag: "Event & Ticket Platform",
          tech: "Flutter • Dart • Firebase",
          link: "/project/6",
        },
        {
          name: "CurrenSee",
          tag: "Real-time Financial Tool",
          tech: "Flutter • Dart • Live API",
          link: "/project/7",
        },
      ],
    },
    fallback: {
      text: "I am specifically tuned to help you explore Abdul Wasay's software engineering portfolio, skills, experience, and projects. Feel free to click any quick chip or ask how to hire him!",
    },
  };

  const handleMouseMove = useCallback((e) => {
    if (!robotRef.current) return;
    const rect = robotRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;

    const rotY = Math.max(-18, Math.min(18, (dx / 300) * 18));
    const rotX = Math.max(-14, Math.min(14, (-dy / 300) * 14));
    setRotation({ x: rotX, y: rotY });

    const eyeX = Math.max(-3, Math.min(3, (dx / 200) * 3));
    const eyeY = Math.max(-2.5, Math.min(2.5, (dy / 200) * 2.5));
    setEyePos({ x: eyeX, y: eyeY });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  const executeNavigation = useCallback((action) => {
    if (!action) return;
    const isMobile = window.innerWidth <= 768;

    if (action.route) {
      navigate(action.route);
      if (isMobile) setIsOpen(false);
      return;
    }

    if (action.sectionId) {
      if (location.pathname !== '/') {
        navigate(`/#${action.sectionId}`);
      } else {
        const el = document.getElementById(action.sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (isMobile) setIsOpen(false);
    }
  }, [navigate, location.pathname]);

  const handleAsk = async (queryText, directKey) => {
    const userMsg = { id: Date.now(), sender: 'user', text: queryText };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const navAction = resolveNavigationAction(queryText, directKey);
    const richPreset = directKey && botResponses[directKey];

    if (richPreset) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'bot',
            text: richPreset.text,
            projects: richPreset.projects || null,
            action: navAction,
          },
        ]);
        setIsTyping(false);
        if (navAction) {
          setTimeout(() => executeNavigation(navAction), 320);
        }
      }, 350);
      return;
    }

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: queryText }),
      });

      if (!res.ok) throw new Error('Network error');
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: data.reply || botResponses.fallback.text,
          action: navAction,
        },
      ]);
      if (navAction) {
        setTimeout(() => executeNavigation(navAction), 350);
      }
    } catch {
      const lower = queryText.toLowerCase();
      let matched = botResponses.fallback.text;
      if (lower.includes('intern') || lower.includes('10pearl') || lower.includes('role') || lower.includes('experience') || lower.includes('job') || lower.includes('kaam') || lower.includes('education') || lower.includes('study') || lower.includes('aptech')) {
        matched = botResponses.experience.text;
      } else if (lower.includes('project') || lower.includes('work') || lower.includes('build')) {
        matched = botResponses.projects.text;
      } else if (lower.includes('skill') || lower.includes('stack') || lower.includes('tech') || lower.includes('language')) {
        matched = botResponses.skills.text;
      } else if (lower.includes('hire') || lower.includes('available') || lower.includes('freelance')) {
        matched = botResponses.hire.text;
      } else if (lower.includes('contact') || lower.includes('email') || lower.includes('phone') || lower.includes('whatsapp') || lower.includes('reach') || lower.includes('call')) {
        matched = botResponses.contact.text;
      } else if (lower.includes('who') || lower.includes('about') || lower.includes('wasay') || lower.includes('pitch')) {
        matched = botResponses.pitch.text;
      } else if (lower.match(/\b(salam|assalam|aoa)\b/)) {
        matched = "👋 Wa Alaikum Assalam! Main Wasay ka AI Assistant hoon. Main aapko Abdul Wasay ke **10Pearls MERN Stack Internship**, **Flutter & Full-Stack Projects**, ya unke **Technical Skills** ke baray mein guide kar sakta hoon. Aap kya explore karna chahte hain?";
      } else if (lower.match(/^(hi|hello|hey|greetings|morning|evening)/)) {
        matched = "👋 Hello! I'm Wasay's AI Assistant. I can help you explore Abdul Wasay's **10Pearls MERN Stack Internship**, **Flutter & Full-Stack Projects**, **Technical Skills**, or connect you directly with him. What would you like to explore?";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: matched,
          projects: matched === botResponses.projects.text ? botResponses.projects.projects : null,
          action: navAction,
        },
      ]);
      if (navAction) {
        setTimeout(() => executeNavigation(navAction), 350);
      }
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    const txt = inputVal.trim();
    setInputVal('');
    handleAsk(txt, null);
  };

  const messagesContainerRef = useRef(null);

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const renderMessageText = (text) => {
    const lines = text.split('\n');
    return lines.map((line, lIdx) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      const isBullet = /^\s*[•-]\s+/.test(line);
      return (
        <span key={lIdx} className={`${styles.textLine} ${isBullet ? styles.bulletLine : ''}`}>
          {parts.map((p, pIdx) => {
            if (p.startsWith('**') && p.endsWith('**')) {
              return (
                <strong key={pIdx} className={styles.boldText}>
                  {p.slice(2, -2)}
                </strong>
              );
            }
            return p;
          })}
        </span>
      );
    });
  };

  return (
    <>
      {/* Interactive Chat Window rendered directly at root fixed level */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className={styles.chatWindow}
          >
            {/* Top subtle clean line */}
            <div className={styles.topAccentBar} />

            {/* Header */}
            <div className={styles.chatHeader}>
              <div className={styles.headerInfo}>
                {/* Premium Brand Logo Avatar */}
                <div className={styles.botAvatarWrapper}>
                  <div className={styles.aiAvatarSquircle}>
                    <BrandLogoSvg size={21} />
                  </div>
                  <span className={styles.onlinePill} aria-hidden="true" />
                </div>

                <div className={styles.headerTitleBlock}>
                  <div className={styles.titleRow}>
                    <h4 className={styles.botTitle}>Wasay AI</h4>
                    <span className={styles.verifiedBadge} title="Verified Assistant">
                      <Check size={10} strokeWidth={3} />
                    </span>
                  </div>
                  <span className={styles.botStatus}>
                    <span className={styles.statusLiveDot} aria-hidden="true" />
                    Interactive Portfolio Assistant
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className={styles.closeBtn}
                aria-label="Close Assistant"
              >
                <X size={15} strokeWidth={2.2} />
              </button>
            </div>

            {/* Conversation Feed / Welcome State */}
            <div className={styles.messagesContainer} ref={messagesContainerRef} aria-live="polite">
              {isWelcome ? (
                <div className={styles.welcome}>
                  <div className={styles.welcomeOrb}>
                    <div className={styles.welcomeAvatar}>
                      <BrandLogoSvg size={30} />
                    </div>
                    <span className={styles.welcomeSpark} aria-hidden="true">
                      <Sparkles size={12} />
                    </span>
                  </div>

                  <span className={styles.welcomeEyebrow}>AI Portfolio Guide</span>
                  <h4 className={styles.welcomeTitle}>
                    Hey, I&apos;m <span className={styles.welcomeTitleAccent}>Wasay AI</span> 👋
                  </h4>
                  <p className={styles.welcomeText}>
                    Explore Abdul Wasay&apos;s projects, engineering skills, experience, or connect with him directly — pick a topic or ask me anything.
                  </p>

                  <div className={styles.starterGrid}>
                    {quickQuestions.map((q) => {
                      const IconComponent = q.icon;
                      return (
                        <button
                          key={q.query}
                          type="button"
                          className={styles.starterCard}
                          onClick={() => handleAsk(q.label, q.query)}
                        >
                          <span className={styles.starterIcon}>
                            <IconComponent size={15} />
                          </span>
                          <span className={styles.starterText}>
                            <span className={styles.starterLabel}>{q.label}</span>
                            <span className={styles.starterDesc}>{q.desc}</span>
                          </span>
                          <ArrowUpRight size={13} className={styles.starterArrow} aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`${styles.messageWrapper} ${m.sender === 'user' ? styles.userWrapper : styles.botWrapper
                        }`}
                    >
                      {m.sender === 'bot' && (
                        <div className={styles.bubbleAvatar}>
                          <BrandLogoSvg size={14} />
                        </div>
                      )}
                      <div className={styles.bubbleContentGroup}>
                        <div
                          className={`${styles.messageBubble} ${m.sender === 'user' ? styles.userBubble : styles.botBubble
                            }`}
                        >
                          {renderMessageText(m.text)}

                          {/* Interactive Mini Project Cards */}
                          {m.projects && m.projects.length > 0 && (
                            <div className={styles.projectsDeck}>
                              {m.projects.map((proj, pIdx) => (
                                <button
                                  key={pIdx}
                                  type="button"
                                  onClick={() => executeNavigation({ route: proj.link })}
                                  className={styles.projectMiniCard}
                                >
                                  <div className={styles.projectMiniHeader}>
                                    <span className={styles.projectMiniName}>{proj.name}</span>
                                    <ExternalLink size={12} className={styles.projectMiniIcon} />
                                  </div>
                                  <span className={styles.projectMiniTag}>{proj.tag}</span>
                                  <div className={styles.projectMiniTech}>{proj.tech}</div>
                                </button>
                              ))}
                            </div>
                          )}

                          {/* Direct Jump Action Chip */}
                          {m.action && (
                            <button
                              type="button"
                              onClick={() => executeNavigation(m.action)}
                              className={styles.navActionPill}
                            >
                              <span>{m.action.label}</span>
                              <ExternalLink size={11} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className={`${styles.messageWrapper} ${styles.botWrapper}`}>
                      <div className={styles.bubbleAvatar}>
                        <BrandLogoSvg size={14} />
                      </div>
                      <div className={`${styles.messageBubble} ${styles.botBubble} ${styles.typingDots}`}>
                        <span /><span /><span />
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </>
              )}
            </div>

            {/* Quick Action Chips with Clean SVG Icons */}
            {!isWelcome && (
              <div className={styles.quickChips}>
                {quickQuestions.map((q, idx) => {
                  const IconComponent = q.icon;
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={styles.chipBtn}
                      onClick={() => handleAsk(q.label, q.query)}
                    >
                      <IconComponent size={12} className={styles.chipIcon} />
                      <span>{q.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Input Dock */}
            <form onSubmit={handleSubmit} className={styles.chatInputForm}>
              <div className={styles.inputWrapper}>
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Ask about skills, projects..."
                  className={styles.chatInput}
                  aria-label="Ask Wasay AI"
                />
                <button
                  type="submit"
                  disabled={!inputVal.trim()}
                  className={`${styles.sendBtn} ${inputVal.trim() ? styles.sendBtnActive : ''}`}
                  aria-label="Send query"
                >
                  <ArrowUp size={16} strokeWidth={2.5} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating 3D Robot Mascot (Clickable Trigger - Preserved Exactly) */}
      <aside aria-label="Interactive AI Assistant" className={styles.companionContainer}>
        <div
          ref={robotRef}
          className={`${styles.robotStage} ${isOpen ? styles.robotActive : ''}`}
          onClick={() => {
            setIsOpen((prev) => !prev);
            setHasUnread(false);
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          role="button"
          tabIndex={0}
          aria-label="Toggle Wasay AI Assistant"
        >
          {/* Unread Alert Ping */}
          {hasUnread && !isOpen && (
            <div className={styles.chatAlertBadge}>
              <span>Chat</span>
            </div>
          )}

          {/* Ambient Glow */}
          <div className={styles.glow} />

          {/* Orbit Ring */}
          <div className={styles.orbitRing} />

          {/* 3D Mesh Body */}
          <div
            className={styles.robotMesh}
            style={{
              transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            }}
          >
            {/* Antenna */}
            <div className={styles.antenna}>
              <div className={styles.antennaBall} />
              <div className={styles.antennaStem} />
            </div>

            {/* Head */}
            <div className={styles.head}>
              <div className={styles.visor}>
                <div className={styles.scanLine} />

                {/* Eyes tracking cursor */}
                <div className={styles.eyeRow}>
                  <div className={styles.eyeSocket}>
                    <div
                      className={`${styles.eye} ${isHovered ? styles.blink : ''}`}
                      style={{ transform: `translate(${eyePos.x}px, ${eyePos.y}px)` }}
                    />
                  </div>
                  <div className={styles.eyeSocket}>
                    <div
                      className={`${styles.eye} ${isHovered ? styles.blink : ''}`}
                      style={{ transform: `translate(${eyePos.x}px, ${eyePos.y}px)` }}
                    />
                  </div>
                </div>

                {/* Visor Grill */}
                <div className={styles.mouth}>
                  <span /><span /><span />
                </div>
              </div>

              {/* Ears */}
              <div className={`${styles.ear} ${styles.earLeft}`}>
                <div className={styles.earDot} />
              </div>
              <div className={`${styles.ear} ${styles.earRight}`}>
                <div className={styles.earDot} />
              </div>
            </div>

            {/* Neck */}
            <div className={styles.neck} />

            {/* Chest */}
            <div className={styles.chest}>
              <div className={styles.coreReactor} />
              <div className={styles.chestLines}>
                <span /><span /><span />
              </div>
            </div>

            {/* Arms */}
            <div className={`${styles.arm} ${styles.armLeft}`}>
              <div className={styles.shoulder} />
              <div className={styles.forearm} />
            </div>
            <div className={`${styles.arm} ${styles.armRight}`}>
              <div className={styles.shoulder} />
              <div className={styles.forearm} />
            </div>
          </div>

          {/* Mascot Status Label */}
          <div className={styles.statusPill}>
            <span className={styles.statusDot} />
            <span className={styles.statusText}>
              {isOpen ? 'Close Chat' : 'Ask Bot'}
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}
