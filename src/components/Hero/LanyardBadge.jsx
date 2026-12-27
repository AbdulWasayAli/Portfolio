import { useEffect, useState } from 'react';
import { personalInfo } from '../../data/portfolioData';
import { RESUME_QR_PATH, RESUME_QR_SIZE } from './resumeQrPath';
import styles from './LanyardBadge.module.css';

const AUTO_FLIP_MS = 7000;

export default function LanyardBadge() {
  const [flipped, setFlipped] = useState(false);
  const [holding, setHolding] = useState(false);

  // Ambient flip every few seconds, paused while hovered (mouse) or keyboard-focused
  // and disabled entirely for visitors who prefer reduced motion.
  useEffect(() => {
    if (holding) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;

    const syncAutoFlip = () => {
      window.clearInterval(timer);
      timer = undefined;
      if (!motionQuery.matches) {
        timer = window.setInterval(() => setFlipped((prev) => !prev), AUTO_FLIP_MS);
      }
    };

    syncAutoFlip();
    motionQuery.addEventListener('change', syncAutoFlip);

    return () => {
      window.clearInterval(timer);
      motionQuery.removeEventListener('change', syncAutoFlip);
    };
  }, [holding]);

  const toggleFlip = () => setFlipped((prev) => !prev);

  const handlePointerEnter = (event) => {
    if (event.pointerType === 'mouse') setHolding(true);
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType === 'mouse') setHolding(false);
  };

  const handleFocus = (event) => {
    // Hold only for keyboard focus so a mouse click doesn't freeze the ambient flip.
    if (event.currentTarget.matches(':focus-visible')) setHolding(true);
  };

  return (
    <div className={styles.lanyardStage}>
      <div className={styles.lanyardRig}>
        <span className={styles.strap} aria-hidden="true" />

        <svg
          className={styles.hardware}
          viewBox="0 0 48 54"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="lanyardMetal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f7e4bf" />
              <stop offset="0.34" stopColor="#d6a266" />
              <stop offset="0.6" stopColor="#a46d37" />
              <stop offset="0.82" stopColor="#c9935a" />
              <stop offset="1" stopColor="#7a4f25" />
            </linearGradient>
            <linearGradient id="lanyardMetalBar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f5deb5" />
              <stop offset="0.38" stopColor="#c89256" />
              <stop offset="1" stopColor="#845427" />
            </linearGradient>
          </defs>

          {/* Swivel crimp gripping the ribbon */}
          <rect x="7" y="1" width="34" height="16" rx="5" fill="url(#lanyardMetal)" stroke="#5d3c1b" strokeWidth="0.8" />
          <path d="M14 5.5v7M34 5.5v7" stroke="#6b4520" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
          <path d="M11 4.6h26" stroke="#fbeccd" strokeWidth="1" strokeLinecap="round" opacity="0.55" />

          {/* Metal ring linking the crimp to the card clasp */}
          <ellipse cx="24" cy="24" rx="7" ry="8.5" fill="none" stroke="#4f3317" strokeWidth="5.6" opacity="0.55" />
          <ellipse cx="24" cy="24" rx="7" ry="8.5" fill="none" stroke="url(#lanyardMetal)" strokeWidth="4.2" />

          {/* Clasp bar sitting over the card slot */}
          <rect x="5" y="31" width="38" height="20" rx="6.5" fill="url(#lanyardMetalBar)" stroke="#5a3a1a" strokeWidth="0.8" />
          <rect x="15" y="42.2" width="18" height="4" rx="2" fill="#24170c" opacity="0.82" />
          <path d="M10 34.6h28" stroke="#fbeccd" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
          <circle cx="10.4" cy="40.5" r="1.1" fill="#4a3015" opacity="0.6" />
          <circle cx="37.6" cy="40.5" r="1.1" fill="#4a3015" opacity="0.6" />
        </svg>

        <button
          type="button"
          className={styles.badge}
          onClick={toggleFlip}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onFocus={handleFocus}
          onBlur={() => setHolding(false)}
          aria-pressed={flipped}
          aria-label="Flip ID badge to view résumé QR code"
        >
          <span className={`${styles.badgeInner} ${flipped ? styles.badgeInnerFlipped : ''}`}>
            {/* Front: portrait + name plate */}
            <span className={`${styles.face} ${styles.front}`}>
              <span className={styles.slot} aria-hidden="true" />

              <span className={styles.photoWrap}>
                <img
                  src={personalInfo.profileImage}
                  alt={`${personalInfo.name} portrait`}
                  className={styles.photo}
                  draggable={false}
                  decoding="async"
                />
                <span className={styles.photoShade} aria-hidden="true" />
                <span className={styles.photoTag} aria-hidden="true">Portfolio ID</span>
              </span>

              <span className={styles.frontPlate}>
                <span className={styles.frontMeta}>
                  <span className={styles.frontName}>{personalInfo.name}</span>
                  <span className={styles.frontRole}>{personalInfo.title}</span>
                </span>
                <span className={styles.monogram} aria-hidden="true">AW</span>
              </span>
            </span>

            {/* Back: identity + résumé QR */}
            <span className={`${styles.face} ${styles.back}`}>
              <span className={styles.backRings} aria-hidden="true" />
              <span className={styles.slot} aria-hidden="true" />

              <span className={styles.backContent}>
                <span className={styles.backOverline}>Portfolio · ID Card</span>

                <span className={styles.backName}>
                  <span className={styles.backNameFirst}>Abdul Wasay</span>
                  <span className={styles.backNameAccent}>Ali</span>
                </span>

                <span className={styles.backRole}>{personalInfo.title}</span>
                <span className={styles.backRule} aria-hidden="true" />
                <span className={styles.backStack}>Flutter · MERN · Cross-Platform</span>

                <span className={styles.qrFrame}>
                  <svg
                    viewBox={`0 0 ${RESUME_QR_SIZE} ${RESUME_QR_SIZE}`}
                    className={styles.qrSvg}
                    shapeRendering="crispEdges"
                    role="img"
                    aria-label={`QR code linking to ${personalInfo.name}'s résumé`}
                  >
                    <rect width={RESUME_QR_SIZE} height={RESUME_QR_SIZE} fill="#f6efe3" />
                    <path d={RESUME_QR_PATH} fill="#17120c" />
                  </svg>
                </span>

                <span className={styles.backCaption}>Scan to view résumé</span>
                <span className={styles.backUrl}>abdulwasayali.vercel.app</span>
              </span>
            </span>
          </span>
        </button>
      </div>

      <button
        type="button"
        className={`${styles.hint} ${flipped ? styles.hintFlipped : ''}`}
        onClick={toggleFlip}
      >
        {flipped ? (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
            <rect x="7" y="7" width="3.5" height="3.5" />
            <rect x="13.5" y="7" width="3.5" height="3.5" />
            <rect x="7" y="13.5" width="3.5" height="3.5" />
            <path d="M13.5 13.5h3.5v3.5h-3.5z" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 2v6h-6" />
            <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
            <path d="M3 22v-6h6" />
            <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
          </svg>
        )}
        <span>{flipped ? 'Scan to view résumé' : 'Tap to flip'}</span>
      </button>
    </div>
  );
}
