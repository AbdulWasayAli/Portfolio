import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Layers,
  CheckCircle2,
  Cpu,
  Sparkles,
  Smartphone,
  Globe,
  Palette,
  X,
  Maximize2,
  Calendar,
  User,
  Monitor,
  Clock,
  Target,
  Lightbulb,
  TrendingUp,
  Share2,
  Check,
  Code2,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import ThemeToggle from '../components/Navbar/ThemeToggle';
import styles from './ProjectDetail.module.css';

const categoryMeta = {
  design: { label: 'Web Design', icon: Palette },
  development: { label: 'Web Development', icon: Globe },
  mobile: { label: 'Mobile App', icon: Smartphone },
};

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -70px 0px' },
  transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
};

function SectionHeading({ icon: Icon, eyebrow, title }) {
  return (
    <div className={styles.sectionHeading}>
      <div className={styles.sectionIcon}>
        <Icon size={18} />
      </div>
      <div>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h2 className={styles.sectionTitle}>{title}</h2>
      </div>
    </div>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const projectIndex = projectsData.findIndex((p) => String(p.id) === String(id));
  const project = projectsData[projectIndex];

  const prevProject = projectIndex > 0 ? projectsData[projectIndex - 1] : null;
  const nextProject =
    projectIndex >= 0 && projectIndex < projectsData.length - 1
      ? projectsData[projectIndex + 1]
      : null;

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setLightboxOpen(false);
    setCopied(false);
  }, [id]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxOpen]);

  if (!project) {
    return (
      <div className={styles.notFoundWrapper}>
        <div className={styles.notFoundCard}>
          <h2>Project Not Found</h2>
          <p>The requested engineering project does not exist or may have been relocated.</p>
          <Link to="/#projects" className={styles.backBtn}>
            <ArrowLeft size={16} /> Return to Projects
          </Link>
        </div>
      </div>
    );
  }

  const meta = categoryMeta[project.category] || categoryMeta.design;
  const CategoryIcon = meta.icon;

  const status = project.status || 'Completed';
  const statusKey = status.toLowerCase();
  const statusClass = statusKey.includes('live')
    ? styles.statusLive
    : statusKey.includes('progress')
      ? styles.statusWip
      : styles.statusDone;

  const hasGithub = project.github && project.github !== '#';
  const hasLive = project.live && project.live !== '#';

  const slug = project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const domain = hasLive
    ? project.live.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `abdulwasayali.dev/projects/${slug}`;

  const facts = [
    { icon: Calendar, label: 'Year', value: project.year || '2025' },
    { icon: User, label: 'Role', value: project.role || 'Developer' },
    { icon: Monitor, label: 'Platform', value: project.platform || 'Web' },
    { icon: Clock, label: 'Duration', value: project.duration || '—' },
  ];

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.pageContainer}>
      {/* Ambient background glows */}
      <div className={styles.ambientGlowTop} />
      <div className={styles.ambientGlowBottom} />

      {/* Top navigation */}
      <nav className={styles.topNavigation}>
        <div className={styles.navInner}>
          <button onClick={() => navigate('/#projects')} className={styles.backNavBtn}>
            <ArrowLeft size={16} />
            <span>Back to Projects</span>
          </button>
          <div className={styles.navRightActions}>
            <button
              type="button"
              onClick={handleShare}
              className={styles.shareBtn}
              aria-label="Copy project link"
            >
              {copied ? <Check size={15} /> : <Share2 size={15} />}
              <span>{copied ? 'Copied!' : 'Share'}</span>
            </button>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <main className={styles.caseStudyMain}>
        {/* Hero header */}
        <motion.header
          className={styles.caseStudyHero}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.metaBadgeRow}>
            <span className={styles.categoryBadge}>
              <CategoryIcon size={14} />
              <span>{meta.label}</span>
            </span>
            <span className={`${styles.statusBadge} ${statusClass}`}>
              <span className={styles.statusDot} />
              {status}
            </span>
            {project.year && <span className={styles.metaYear}>{project.year}</span>}
          </div>

          <h1 className={styles.projectHeroTitle}>{project.title}</h1>
          {project.subtitle && (
            <p className={styles.projectHeroSubtitle}>{project.subtitle}</p>
          )}

          <div className={styles.heroActionsRow}>
            <div className={styles.techTagsList}>
              {project.tags.map((tag, idx) => (
                <span key={idx} className={styles.techTagPill}>
                  {tag}
                </span>
              ))}
            </div>

            {(hasGithub || hasLive) && (
              <div className={styles.externalLinksGroup}>
                {hasGithub && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.gitActionBtn}
                  >
                    <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    <span>GitHub Repository</span>
                  </a>
                )}
                {hasLive && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.liveActionBtn}
                  >
                    <span>Live Preview</span>
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.header>

        {/* Media showcase */}
        <motion.section
          className={styles.showcaseStage}
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.05 }}
        >
          <div className={styles.showcaseAura} aria-hidden="true" />
          <div
            className={`${styles.mediaFrame} ${project.image ? styles.clickableMedia : ''}`}
            onClick={() => project.image && setLightboxOpen(true)}
            role={project.image ? 'button' : undefined}
            tabIndex={project.image ? 0 : undefined}
            onKeyDown={(e) => {
              if (project.image && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                setLightboxOpen(true);
              }
            }}
            aria-label={project.image ? `Zoom ${project.title} preview` : undefined}
          >
            {project.image ? (
              project.category === 'mobile' ? (
                <div className={styles.phoneStage}>
                  <div className={styles.phoneDeviceBezel}>
                    <div className={styles.phoneNotch} />
                    <img
                      src={project.image}
                      alt={project.title}
                      className={styles.phoneImage}
                    />
                  </div>
                </div>
              ) : (
                <div className={styles.browserWindow}>
                  <div className={styles.browserChrome}>
                    <div className={styles.browserDots} aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className={styles.browserAddress}>
                      <Globe size={11} />
                      <span>{domain}</span>
                    </div>
                    <span className={styles.browserSpacer} aria-hidden="true" />
                  </div>
                  <div className={styles.browserViewport}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className={styles.showcaseImage}
                    />
                  </div>
                </div>
              )
            ) : (
              <div className={styles.placeholderMedia}>
                <Sparkles size={36} />
                <span>Engineering Showcase</span>
              </div>
            )}

            {project.image && (
              <span className={styles.zoomHintPill}>
                <Maximize2 size={13} />
                <span>Click to expand</span>
              </span>
            )}
          </div>
        </motion.section>

        {/* Full-screen image lightbox */}
        {lightboxOpen && project.image && (
          <div
            className={styles.lightboxOverlay}
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} full preview`}
          >
            <button
              className={styles.lightboxCloseBtn}
              onClick={() => setLightboxOpen(false)}
              aria-label="Close preview"
            >
              <X size={20} />
            </button>
            <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
              <img
                src={project.image}
                alt={project.title}
                className={styles.lightboxImage}
              />
              <div className={styles.lightboxCaption}>
                <span>{project.title}</span>
                <span className={styles.lightboxHint}>Esc to close</span>
              </div>
            </div>
          </div>
        )}

        {/* Case study content */}
        <div className={styles.contentLayout}>
          <div className={styles.mainColumn}>
            <motion.section className={styles.sectionCard} {...fadeUp}>
              <SectionHeading
                icon={Layers}
                eyebrow="Executive Summary"
                title="Project Overview & Problem Statement"
              />
              <p className={styles.bodyText}>
                {project.overview || project.description}
              </p>
            </motion.section>

            <div className={styles.storyGrid}>
              <motion.article
                className={`${styles.storyCard} ${styles.challengeCard}`}
                {...fadeUp}
              >
                <div className={`${styles.storyIcon} ${styles.storyIconWarm}`}>
                  <Target size={18} />
                </div>
                <span className={styles.eyebrow}>The Challenge</span>
                <h3 className={styles.storyTitle}>What needed solving</h3>
                <p className={styles.bodyText}>
                  {project.challenge || project.description}
                </p>
              </motion.article>

              <motion.article
                className={`${styles.storyCard} ${styles.solutionCard}`}
                {...fadeUp}
              >
                <div className={`${styles.storyIcon} ${styles.storyIconCool}`}>
                  <Lightbulb size={18} />
                </div>
                <span className={styles.eyebrow}>The Solution</span>
                <h3 className={styles.storyTitle}>How I approached it</h3>
                <p className={styles.bodyText}>
                  {project.solution || project.architecture || project.description}
                </p>
              </motion.article>
            </div>

            {project.keyFeatures && project.keyFeatures.length > 0 && (
              <motion.section className={styles.sectionCard} {...fadeUp}>
                <SectionHeading
                  icon={CheckCircle2}
                  eyebrow="Product Capabilities"
                  title="Key Features & Engineering Deliverables"
                />
                <ul className={styles.featuresList}>
                  {project.keyFeatures.map((feat, index) => (
                    <li key={index} className={styles.featureItem}>
                      <span className={styles.bulletCheck}>
                        <Check size={13} />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </motion.section>
            )}

            {project.architecture && (
              <motion.section className={styles.sectionCard} {...fadeUp}>
                <SectionHeading
                  icon={Cpu}
                  eyebrow="Under The Hood"
                  title="Architecture & Tech Stack"
                />
                <p className={styles.bodyText}>{project.architecture}</p>
                <div className={styles.stackChips}>
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className={styles.stackChip}>
                      <Code2 size={12} />
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.section>
            )}

            {project.outcome && project.outcome.length > 0 && (
              <motion.section className={styles.sectionCard} {...fadeUp}>
                <SectionHeading
                  icon={TrendingUp}
                  eyebrow="Outcome & Impact"
                  title="What This Project Delivered"
                />
                <div className={styles.outcomeList}>
                  {project.outcome.map((item, index) => (
                    <div key={index} className={styles.outcomeItem}>
                      <span className={styles.outcomeIndex}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}
          </div>

          {/* Sticky project snapshot */}
          <aside className={styles.sideColumn}>
            <motion.div className={styles.sideCard} {...fadeUp}>
              <h3 className={styles.sideTitle}>Project Snapshot</h3>
              <ul className={styles.factsList}>
                {facts.map(({ icon: Icon, label, value }) => (
                  <li key={label} className={styles.factRow}>
                    <span className={styles.factIcon}>
                      <Icon size={15} />
                    </span>
                    <span className={styles.factLabel}>{label}</span>
                    <span className={styles.factValue}>{value}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.sideDivider} />

              <div className={styles.sideStatusRow}>
                <span className={styles.factLabel}>Status</span>
                <span className={`${styles.statusBadge} ${statusClass}`}>
                  <span className={styles.statusDot} />
                  {status}
                </span>
              </div>

              <button
                type="button"
                className={styles.shareButton}
                onClick={handleShare}
              >
                {copied ? <Check size={15} /> : <Share2 size={15} />}
                {copied ? 'Link copied!' : 'Share this project'}
              </button>
            </motion.div>
          </aside>
        </div>

        {/* Previous / Next project pagination */}
        <footer className={styles.projectFooterNav}>
          {prevProject ? (
            <button
              onClick={() => navigate(`/project/${prevProject.id}`)}
              className={`${styles.navProjectCard} ${styles.prevCard}`}
            >
              <ArrowLeft size={20} className={styles.navArrow} />
              {prevProject.image && (
                <img
                  src={prevProject.image}
                  alt=""
                  className={styles.navThumb}
                  aria-hidden="true"
                />
              )}
              <div className={styles.navInfo}>
                <span className={styles.navSub}>Previous Project</span>
                <span className={styles.navTitle}>{prevProject.title}</span>
              </div>
            </button>
          ) : (
            <div className={styles.navSpacer} />
          )}

          {nextProject ? (
            <button
              onClick={() => navigate(`/project/${nextProject.id}`)}
              className={`${styles.navProjectCard} ${styles.nextCard}`}
            >
              <div className={styles.navInfo}>
                <span className={styles.navSub}>Next Project</span>
                <span className={styles.navTitle}>{nextProject.title}</span>
              </div>
              {nextProject.image && (
                <img
                  src={nextProject.image}
                  alt=""
                  className={styles.navThumb}
                  aria-hidden="true"
                />
              )}
              <ArrowRight size={20} className={styles.navArrow} />
            </button>
          ) : (
            <div className={styles.navSpacer} />
          )}
        </footer>
      </main>
    </div>
  );
}
