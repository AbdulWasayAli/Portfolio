import { Briefcase, Layers, GraduationCap, MapPin, ArrowUpRight, Terminal } from 'lucide-react';
import { aboutData, personalInfo } from '../../data/portfolioData';
import styles from './About.module.css';

export default function About() {
  const snapshotItems = [
    {
      icon: Briefcase,
      label: 'Current Role',
      value: 'MERN Stack Intern',
      meta: '10Pearls Pakistan · Cohort 10',
      accent: 'cyan',
    },
    {
      icon: Layers,
      label: 'Core Focus',
      value: 'Flutter & MERN Stack',
      meta: 'iOS, Android & Scalable Web Apps',
      accent: 'indigo',
    },
    {
      icon: GraduationCap,
      label: 'Education',
      value: 'Diploma in Software Eng.',
      meta: 'Aptech Computer Education (SBTE)',
      accent: 'emerald',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Karachi, Pakistan',
      meta: 'Remote Ready · UTC+5 (PKT)',
      accent: 'slate',
    },
  ];

  const engineeringPillars = ['Clean Architecture', 'Cross-Platform UI', 'RESTful APIs', 'Agile Delivery'];

  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        {/* Section Heading — same reveal animation as Education */}
        <div className="section-heading reveal">
          <span className="subtitle">About Me</span>
          <h2>Get To <span className="gradient-heading">Know Me</span></h2>
        </div>

        <div className={styles.aboutGrid}>
          {/* Left Column — Executive Engineering Snapshot Bento Card */}
          <div className={`${styles.snapshotWrapper} reveal-left`}>
            <div className={styles.snapshotCard}>
              {/* Header Bar */}
              <div className={styles.snapshotHeader}>
                <div className={styles.snapshotBadge}>
                  <Terminal size={13} className={styles.snapshotBadgeIcon} />
                  <span>PROFILE SNAPSHOT</span>
                </div>
                <div className={styles.availabilityPill}>
                  <span className={styles.availabilityDot} />
                  <span>Open to Work</span>
                </div>
              </div>

              {/* Structured Info Rows */}
              <div className={styles.snapshotRows}>
                {snapshotItems.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <div key={idx} className={styles.snapshotRow}>
                      <div className={`${styles.rowIconBox} ${styles[`icon_${item.accent}`]}`}>
                        <IconComp size={17} strokeWidth={2.1} />
                      </div>
                      <div className={styles.rowContent}>
                        <span className={styles.rowLabel}>{item.label}</span>
                        <div className={styles.rowValue}>{item.value}</div>
                        <span className={styles.rowMeta}>{item.meta}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footer Engineering Pillars */}
              <div className={styles.snapshotFooter}>
                <div className={styles.pillarsRow}>
                  {engineeringPillars.map((pillar, idx) => (
                    <span key={idx} className={styles.pillarTag}>
                      {pillar}
                    </span>
                  ))}
                </div>
                <a
                  href="#experience"
                  className={styles.snapshotLink}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Full Track</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Content — slide in from right */}
          <div className={`${styles.contentWrapper} reveal-right`}>
            <h2 className={styles.aboutTitle}>
              Aspiring <span>Software Engineer</span> based in Karachi
            </h2>

            {aboutData.paragraphs.map((text, index) => (
              <p key={index} className={styles.aboutText}>{text}</p>
            ))}

            {/* Stats */}
            <div className={styles.statsGrid}>
              {aboutData.stats.map((stat, index) => (
                <div
                  key={index}
                  className={`${styles.statCard} reveal-scale delay-${index + 1}`}
                >
                  <div className={styles.statValue}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className={styles.aboutButtons}>
              <a
                href={personalInfo.resumeUrl}
                className="btn btn-primary"
                download="Abdul_Wasay_Ali_Resume.pdf"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                className="btn btn-outline"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <span>Let's Talk</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
