import { useCallback, useEffect, useRef, useState } from 'react';
import { personalInfo } from '../../data/portfolioData';
import { RESUME_QR_PATH, RESUME_QR_SIZE } from './resumeQrPath';
import styles from './LanyardBadge.module.css';

const AUTO_FLIP_MS = 7000;
const DRAG_THRESHOLD_PX = 5;
const TILT_X_DEG = 8;
const TILT_Y_DEG = 14;
// While grabbed, the whole rig (ribbon + clip + card) sways from its ceiling anchor.
const RIG_SWING_RATIO = 24;
const MAX_RIG_SWING_DEG = 16;
const RIG_LIFT_RATIO = 18;
const RIG_LIFT_UP = 8;
const RIG_LIFT_DOWN = 10;
const REST_SWING = { deg: 0, lift: 0 };

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// Pick the equivalent angle (target + 360°k) closest to the current rotation so
// flips always continue in the direction the card was already facing.
const nearestAngle = (target, from) => target + 360 * Math.round((from - target) / 360);

export default function LanyardBadge() {
  const [flipped, setFlipped] = useState(false);
  const [angle, setAngle] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [swing, setSwing] = useState(REST_SWING);
  const [dragging, setDragging] = useState(false);
  const [pressing, setPressing] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusHeld, setFocusHeld] = useState(false);

  const angleRef = useRef(0);
  const flippedRef = useRef(false);
  const dragRef = useRef(null);
  const suppressClickRef = useRef(false);
  const reduceMotionRef = useRef(false);

  const holding = hovered || focusHeld;

  const commitAngle = useCallback((nextFlipped, nextAngle) => {
    angleRef.current = nextAngle;
    flippedRef.current = nextFlipped;
    setFlipped(nextFlipped);
    setAngle(nextAngle);
  }, []);

  const flipTo = useCallback(
    (nextFlipped) => {
      commitAngle(nextFlipped, nearestAngle(nextFlipped ? 180 : 0, angleRef.current));
    },
    [commitAngle]
  );

  const toggleFlip = useCallback(() => {
    flipTo(!flippedRef.current);
  }, [flipTo]);

  // Track the reduced-motion preference for pointer handlers.
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      reduceMotionRef.current = motionQuery.matches;
    };

    syncMotion();
    motionQuery.addEventListener('change', syncMotion);
    return () => motionQuery.removeEventListener('change', syncMotion);
  }, []);

  // Ambient flip every few seconds. Paused while hovered (mouse), keyboard-focused
  // or pressed/dragged, and disabled entirely for reduced-motion visitors.
  useEffect(() => {
    if (holding || pressing) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;

    const schedule = () => {
      window.clearTimeout(timer);
      timer = undefined;
      if (!motionQuery.matches) {
        timer = window.setTimeout(() => flipTo(!flippedRef.current), AUTO_FLIP_MS);
      }
    };

    schedule();
    motionQuery.addEventListener('change', schedule);

    return () => {
      window.clearTimeout(timer);
      motionQuery.removeEventListener('change', schedule);
    };
  }, [holding, pressing, flipped, flipTo]);

  const handlePointerEnter = (event) => {
    if (event.pointerType === 'mouse') setHovered(true);
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType !== 'mouse') return;
    if (!dragRef.current) setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  // Hold only for keyboard focus so a mouse click doesn't freeze the ambient flip.
  const handleFocus = (event) => {
    if (event.currentTarget.matches(':focus-visible')) setFocusHeld(true);
  };

  const handleBlur = () => {
    setFocusHeld(false);
    setTilt({ x: 0, y: 0 });
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (dragRef.current) return;

    const rect = event.currentTarget.getBoundingClientRect();
    dragRef.current = {
      pointerId: event.pointerId,
      pointerType: event.pointerType,
      startX: event.clientX,
      startY: event.clientY,
      startAngle: angleRef.current,
      width: rect.width || 1,
      moved: false,
    };
    setPressing(true);
    setTilt({ x: 0, y: 0 });
    setSwing(REST_SWING);

    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is a progressive enhancement.
    }
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;

    if (drag && drag.pointerId === event.pointerId) {
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;

      if (!drag.moved) {
        if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
        drag.moved = true;
        setDragging(true);
      }

      // A full card-width drag turns the badge 180°; pulling right brings the right
      // edge toward the viewer (negative rotateY).
      const nextAngle = drag.startAngle - (dx / drag.width) * 180;
      angleRef.current = nextAngle;
      setAngle(nextAngle);

      // Swing the ribbon, clip and card together around the ceiling anchor while
      // the badge is held (skipped for reduced-motion visitors).
      if (!reduceMotionRef.current) {
        const nextSwing = {
          // A hanging rig pivots from its top: negative CSS rotation swings the
          // card to the right in sync with a rightward drag.
          deg: clamp((dx / drag.width) * -RIG_SWING_RATIO, -MAX_RIG_SWING_DEG, MAX_RIG_SWING_DEG),
          lift: clamp((dy / drag.width) * RIG_LIFT_RATIO, -RIG_LIFT_UP, RIG_LIFT_DOWN),
        };
        setSwing((prev) =>
          Math.abs(prev.deg - nextSwing.deg) < 0.01 && Math.abs(prev.lift - nextSwing.lift) < 0.01
            ? prev
            : nextSwing
        );
      }
      return;
    }

    // Subtle 3D tilt that follows the cursor (mouse only, motion allowed).
    if (event.pointerType !== 'mouse' || drag || reduceMotionRef.current) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const nx = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
    const ny = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);

    setTilt((prev) =>
      Math.abs(prev.x - nx) < 0.004 && Math.abs(prev.y - ny) < 0.004 ? prev : { x: nx, y: ny }
    );
  };

  const finishDrag = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    dragRef.current = null;
    setPressing(false);

    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Already released.
    }

    if (drag.moved) {
      const current = angleRef.current;
      const normalised = ((current % 360) + 360) % 360;
      const nextFlipped = normalised > 90 && normalised < 270;

      setDragging(false);
      setSwing(REST_SWING);
      commitAngle(nextFlipped, nearestAngle(nextFlipped ? 180 : 0, current));

      // Swallow the click that follows a drag; the drag itself already decided the side.
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 120);
    }

    if (drag.pointerType === 'mouse') {
      const rect = event.currentTarget.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) setHovered(false);
    }
  };

  const handleClick = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    toggleFlip();
  };

  const hasTilt = tilt.x !== 0 || tilt.y !== 0;
  const tiltStyle = hasTilt
    ? {
        transform: `rotateX(${(tilt.y * TILT_X_DEG).toFixed(2)}deg) rotateY(${(-tilt.x * TILT_Y_DEG).toFixed(2)}deg)`,
      }
    : undefined;
  const innerStyle = { transform: `rotateY(${angle.toFixed(2)}deg)` };
  const swingStyle = {
    transform: `translateY(${swing.lift.toFixed(2)}px) rotate(${swing.deg.toFixed(2)}deg)`,
  };

  return (
    <div className={styles.lanyardStage}>
      <div className={`${styles.lanyardRig} ${dragging ? styles.rigHeld : ''}`}>
        <div
          className={`${styles.lanyardSwing} ${pressing ? styles.lanyardSwingDragging : ''}`}
          style={swingStyle}
        >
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
            className={`${styles.badge} ${dragging ? styles.badgeDragging : ''}`}
            onClick={handleClick}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            onFocus={handleFocus}
            onBlur={handleBlur}
            aria-pressed={flipped}
            aria-label="Flip ID badge: drag, tap, or press to view résumé QR code"
          >
            <span className={styles.badgeTilt} style={tiltStyle}>
              <span
                className={`${styles.badgeInner} ${dragging ? styles.badgeInnerDragging : ''}`}
                style={innerStyle}
              >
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
                  <span className={styles.backMark} aria-hidden="true">
                    <span className={styles.backMarkWrap}>
                      <span className={styles.backMarkMono}>AW</span>
                    </span>
                  </span>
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
            </span>
          </button>
        </div>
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
        <span>{flipped ? 'Scan to view résumé' : 'Drag or tap to flip'}</span>
      </button>
    </div>
  );
}
