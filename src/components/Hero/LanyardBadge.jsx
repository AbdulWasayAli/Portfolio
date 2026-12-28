import { useCallback, useEffect, useRef, useState } from 'react';
import { personalInfo } from '../../data/portfolioData';
import styles from './LanyardBadge.module.css';

const AUTO_FLIP_MS = 7000;
const STRAP_MARKS = [0, 1, 2, 3];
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
const BADGE_LOCATION = `${personalInfo.location.split(',').pop().trim()}, Pakistan`;

// Release inertia: an under-damped spring carries the swing's release velocity
// briefly past vertical, then lets it overshoot and settle back to rest.
const INERTIA_DURATION_MS = 1000;
const INERTIA_FADE_MS = 220;
const INERTIA_SAMPLE_WINDOW_MS = 150;
const INERTIA_IDLE_MS = 120;
const INERTIA_FLING_GAIN = 1.25;
const INERTIA_DEG_FREQ = 8;
const INERTIA_DEG_DAMPING = 0.42;
const INERTIA_LIFT_FREQ = 8;
const INERTIA_LIFT_DAMPING = 0.42;
const INERTIA_MAX_ENERGY_DEG = 20.5;
const INERTIA_MAX_ENERGY_LIFT = 13;
const INERTIA_MAX_VEL_DEG = 110;
const INERTIA_MAX_VEL_LIFT = 80;
const SWING_SAMPLE_RETENTION_MS = 260;
const SWING_MAX_SAMPLES = 12;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// Closed-form position of a damped spring at time t (seconds).
const springPositionAt = (from, velocity, freq, damping, t) => {
  const dampedFreq = freq * Math.sqrt(1 - damping * damping);
  const decay = Math.exp(-damping * freq * t);
  const cosine = Math.cos(dampedFreq * t);
  const sine = Math.sin(dampedFreq * t);
  return decay * (from * cosine + ((velocity + damping * freq * from) / dampedFreq) * sine);
};

// Pre-sample the 1s spring settle at 60fps so it can run on the compositor via
// the Web Animations API without React re-renders every frame.
const buildSwingInertiaFrames = (from, velocity) => {
  const steps = Math.round((INERTIA_DURATION_MS / 1000) * 60);
  const fadeStart = INERTIA_DURATION_MS - INERTIA_FADE_MS;
  const frames = [];

  for (let i = 0; i <= steps; i += 1) {
    const ms = (i / steps) * INERTIA_DURATION_MS;
    const t = ms / 1000;
    let deg = springPositionAt(from.deg, velocity.deg, INERTIA_DEG_FREQ, INERTIA_DEG_DAMPING, t);
    let lift = springPositionAt(from.lift, velocity.lift, INERTIA_LIFT_FREQ, INERTIA_LIFT_DAMPING, t);

    if (ms > fadeStart) {
      const progress = (ms - fadeStart) / INERTIA_FADE_MS;
      const fade = 0.5 + 0.5 * Math.cos(Math.PI * progress);
      deg *= fade;
      lift *= fade;
    }

    frames.push({ transform: `translateY(${lift.toFixed(2)}px) rotate(${deg.toFixed(2)}deg)` });
  }

  frames[frames.length - 1] = { transform: 'translateY(0px) rotate(0deg)' };
  return frames;
};

// Cap release velocity by spring energy so a hard fling never swings past the
// lanyard's comfortable envelope, while still keeping its momentum.
const limitReleaseVelocity = (from, velocity) => {
  const maxDeg = Math.min(
    INERTIA_MAX_VEL_DEG,
    Math.sqrt(Math.max(0, INERTIA_MAX_ENERGY_DEG ** 2 - from.deg ** 2)) * INERTIA_DEG_FREQ
  );
  const maxLift = Math.min(
    INERTIA_MAX_VEL_LIFT,
    Math.sqrt(Math.max(0, INERTIA_MAX_ENERGY_LIFT ** 2 - from.lift ** 2)) * INERTIA_LIFT_FREQ
  );

  return {
    deg: clamp(velocity.deg, -maxDeg, maxDeg),
    lift: clamp(velocity.lift, -maxLift, maxLift),
  };
};

// Pointer velocity (px/s) over the final ~150ms of the drag, fading out if the
// visitor paused before letting go.
const readReleaseVelocity = (samples) => {
  if (!samples || samples.length < 2) return { x: 0, y: 0 };

  const now = performance.now();
  const last = samples[samples.length - 1];
  const idle = now - last.t;
  if (idle >= INERTIA_IDLE_MS) return { x: 0, y: 0 };

  const cutoff = now - INERTIA_SAMPLE_WINDOW_MS;
  let first = null;
  for (let i = 0; i < samples.length; i += 1) {
    if (samples[i].t >= cutoff) {
      first = samples[i];
      break;
    }
  }
  if (!first || first === last) return { x: 0, y: 0 };

  const dt = (last.t - first.t) / 1000;
  if (dt <= 0.012) return { x: 0, y: 0 };

  const fade = 1 - idle / INERTIA_IDLE_MS;
  return {
    x: ((last.x - first.x) / dt) * fade,
    y: ((last.y - first.y) / dt) * fade,
  };
};

// Pick the equivalent angle (target + 360°k) closest to the current rotation so
// flips always continue in the direction the card was already facing.
const nearestAngle = (target, from) => target + 360 * Math.round((from - target) / 360);

export default function LanyardBadge() {
  const [flipped, setFlipped] = useState(false);
  const [angle, setAngle] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [swing, setSwing] = useState(REST_SWING);
  const [dragging, setDragging] = useState(false);
  const [inertia, setInertia] = useState(false);
  const [pressing, setPressing] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusHeld, setFocusHeld] = useState(false);

  const angleRef = useRef(0);
  const flippedRef = useRef(false);
  const dragRef = useRef(null);
  const suppressClickRef = useRef(false);
  const reduceMotionRef = useRef(false);
  const swingRef = useRef(REST_SWING);
  const swingElRef = useRef(null);
  const inertiaAnimRef = useRef(null);

  const holding = hovered || focusHeld;

  const applySwing = useCallback((next) => {
    swingRef.current = next;
    setSwing(next);
  }, []);

  const stopSwingInertia = useCallback(() => {
    const animation = inertiaAnimRef.current;
    if (animation) {
      inertiaAnimRef.current = null;
      animation.cancel();
    }
    setInertia(false);
  }, []);

  const launchSwingInertia = useCallback((from, velocity) => {
    const el = swingElRef.current;
    if (reduceMotionRef.current || !el || typeof el.animate !== 'function') {
      applySwing(REST_SWING);
      return;
    }

    const previous = inertiaAnimRef.current;
    if (previous) {
      inertiaAnimRef.current = null;
      previous.cancel();
    }

    const frames = buildSwingInertiaFrames(from, velocity);
    setInertia(true);
    // The resting transform sits underneath the animation so the hand-off back
    // to React state is seamless when the inertia finishes.
    applySwing(REST_SWING);

    const animation = el.animate(frames, {
      duration: INERTIA_DURATION_MS,
      easing: 'linear',
    });
    inertiaAnimRef.current = animation;

    animation.finished.then(
      () => {
        if (inertiaAnimRef.current !== animation) return;
        inertiaAnimRef.current = null;
        setInertia(false);
      },
      () => {
        // Cancelled by a new grab or unmount; nothing left to settle.
      }
    );
  }, [applySwing]);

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

  // Stop any in-flight release inertia if the badge unmounts mid-swing.
  useEffect(
    () => () => {
      const animation = inertiaAnimRef.current;
      if (animation) {
        inertiaAnimRef.current = null;
        animation.cancel();
      }
    },
    []
  );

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

    stopSwingInertia();
    const rect = event.currentTarget.getBoundingClientRect();
    dragRef.current = {
      pointerId: event.pointerId,
      pointerType: event.pointerType,
      startX: event.clientX,
      startY: event.clientY,
      startAngle: angleRef.current,
      width: rect.width || 1,
      moved: false,
      samples: [{ t: performance.now(), x: event.clientX, y: event.clientY }],
    };
    setPressing(true);
    setTilt({ x: 0, y: 0 });
    applySwing(REST_SWING);

    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is a progressive enhancement.
    }
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;

    if (drag && drag.pointerId === event.pointerId) {
      const now = performance.now();
      drag.samples.push({ t: now, x: event.clientX, y: event.clientY });
      while (
        drag.samples.length > 2 &&
        (drag.samples.length > SWING_MAX_SAMPLES ||
          now - drag.samples[0].t > SWING_SAMPLE_RETENTION_MS)
      ) {
        drag.samples.shift();
      }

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
        const prev = swingRef.current;
        if (
          Math.abs(prev.deg - nextSwing.deg) >= 0.01 ||
          Math.abs(prev.lift - nextSwing.lift) >= 0.01
        ) {
          applySwing(nextSwing);
        }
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
      if (event.type === 'pointercancel' || reduceMotionRef.current) {
        applySwing(REST_SWING);
      } else {
        const release = readReleaseVelocity(drag.samples);
        const from = swingRef.current;
        const velocity = limitReleaseVelocity(from, {
          deg: -(release.x / drag.width) * RIG_SWING_RATIO * INERTIA_FLING_GAIN,
          lift: (release.y / drag.width) * RIG_LIFT_RATIO * INERTIA_FLING_GAIN,
        });
        launchSwingInertia(from, velocity);
      }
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
  const swingClassName = [
    styles.lanyardSwing,
    pressing ? styles.lanyardSwingDragging : '',
    inertia ? styles.lanyardSwingInertia : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={styles.lanyardStage}>
      <div className={`${styles.lanyardRig} ${dragging ? styles.rigHeld : ''}`}>
        <div
          ref={swingElRef}
          className={swingClassName}
          style={swingStyle}
        >
          <span className={styles.strap} aria-hidden="true">
            <span className={styles.strapBrand}>
              {STRAP_MARKS.map((mark) => (
                <span key={mark} className={styles.strapMark}>Wasay</span>
              ))}
            </span>
          </span>

          <svg
            className={styles.hardware}
            viewBox="0 0 48 54"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <linearGradient id="lanyardMetal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fbeacb" />
                <stop offset="0.22" stopColor="#e5b779" />
                <stop offset="0.46" stopColor="#c18a51" />
                <stop offset="0.68" stopColor="#96612f" />
                <stop offset="0.84" stopColor="#d3a063" />
                <stop offset="1" stopColor="#70471f" />
              </linearGradient>
              <linearGradient id="lanyardRing" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f8e7c5" />
                <stop offset="0.36" stopColor="#d7a265" />
                <stop offset="0.7" stopColor="#8f5c2d" />
                <stop offset="1" stopColor="#b9834c" />
              </linearGradient>
              <linearGradient id="lanyardMetalBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fdf0d3" />
                <stop offset="0.16" stopColor="#ecc58c" />
                <stop offset="0.4" stopColor="#cf9a5c" />
                <stop offset="0.58" stopColor="#a8703a" />
                <stop offset="0.74" stopColor="#c28c53" />
                <stop offset="0.9" stopColor="#855427" />
                <stop offset="1" stopColor="#5c3917" />
              </linearGradient>
              <linearGradient id="lanyardBarGloss" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff6e2" stopOpacity="0.5" />
                <stop offset="0.35" stopColor="#ffe9c4" stopOpacity="0.1" />
                <stop offset="0.6" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="1" stopColor="#2b1909" stopOpacity="0.42" />
              </linearGradient>
              <linearGradient id="lanyardCrimpGloss" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff4de" stopOpacity="0.48" />
                <stop offset="0.45" stopColor="#fff4de" stopOpacity="0" />
                <stop offset="1" stopColor="#241408" stopOpacity="0.4" />
              </linearGradient>
              <radialGradient id="lanyardRivet" cx="0.35" cy="0.3" r="0.85">
                <stop offset="0" stopColor="#fff2d4" />
                <stop offset="0.45" stopColor="#dca96c" />
                <stop offset="0.8" stopColor="#9a6532" />
                <stop offset="1" stopColor="#5c3a18" />
              </radialGradient>
            </defs>

            {/* Swivel crimp gripping the woven ribbon */}
            <rect x="7" y="1" width="34" height="16" rx="5" fill="url(#lanyardMetal)" stroke="#4e3115" strokeWidth="0.9" />
            <rect x="7.9" y="1.9" width="32.2" height="14.2" rx="4.2" fill="url(#lanyardCrimpGloss)" />
            <path d="M12 6v6.5M14.6 5.4v7.8M33 5.4v7.8M35.6 6v6.5" stroke="#5f3d1d" strokeWidth="0.9" strokeLinecap="round" opacity="0.55" />
            <path d="M12.8 6v6.5M15.3 5.4v7.8M33.8 5.4v7.8M36.4 6v6.5" stroke="#f9e6c2" strokeWidth="0.55" strokeLinecap="round" opacity="0.4" />
            <path d="M11.6 4.2h24.8" stroke="#fff2d8" strokeWidth="1" strokeLinecap="round" opacity="0.72" />
            <path d="M10.6 14.4h26.8" stroke="#3e2811" strokeWidth="0.9" strokeLinecap="round" opacity="0.45" />

            {/* Metal ring linking the crimp to the card clasp */}
            <ellipse cx="24" cy="24" rx="7" ry="8.5" fill="none" stroke="#3e2812" strokeWidth="6.2" opacity="0.6" />
            <ellipse cx="24" cy="24" rx="7" ry="8.5" fill="none" stroke="url(#lanyardRing)" strokeWidth="4.2" />
            <path d="M18.6 20.1c1.4-2.8 4-4.3 7-4.4" fill="none" stroke="#fff0ce" strokeWidth="1" strokeLinecap="round" opacity="0.75" />
            <path d="M29.6 28.1c-1.5 2.6-4.1 3.9-7 4" fill="none" stroke="#3d2711" strokeWidth="0.9" strokeLinecap="round" opacity="0.5" />

            {/* Clasp bar sitting over the card slot */}
            <rect x="5" y="31" width="38" height="20" rx="6.5" fill="url(#lanyardMetalBar)" stroke="#4a2f14" strokeWidth="0.9" />
            <rect x="6.1" y="32.1" width="35.8" height="17.8" rx="5.6" fill="url(#lanyardBarGloss)" />
            <path d="M11 33.5h26" stroke="#fff4dd" strokeWidth="1.05" strokeLinecap="round" opacity="0.7" />
            <path d="M10.2 34.4h27.6" stroke="#5a3a19" strokeWidth="0.7" strokeLinecap="round" opacity="0.4" />

            {/* Engraved AW brand monogram */}
            <text x="24" y="39.75" textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic" fontWeight="800" fontSize="6.2" letterSpacing="-0.3" fill="#f6ddb7" opacity="0.5">AW</text>
            <text x="24" y="39.2" textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic" fontWeight="800" fontSize="6.2" letterSpacing="-0.3" fill="#3a2410" opacity="0.9">AW</text>

            {/* Machined side screws */}
            <circle cx="9.6" cy="40.2" r="1.45" fill="#5b3a18" opacity="0.55" />
            <circle cx="9.6" cy="40.2" r="1.15" fill="url(#lanyardRivet)" />
            <path d="M8.8 40.5l1.6-.6" stroke="#3f2810" strokeWidth="0.55" strokeLinecap="round" opacity="0.75" />
            <circle cx="38.4" cy="40.2" r="1.45" fill="#5b3a18" opacity="0.55" />
            <circle cx="38.4" cy="40.2" r="1.15" fill="url(#lanyardRivet)" />
            <path d="M37.6 40.5l1.6-.6" stroke="#3f2810" strokeWidth="0.55" strokeLinecap="round" opacity="0.75" />

            {/* Card slot + bottom inner shadow */}
            <rect x="15" y="42.2" width="18" height="4" rx="2" fill="#1d1107" />
            <rect x="15" y="42.2" width="18" height="4" rx="2" fill="none" stroke="#f3d4a4" strokeWidth="0.45" opacity="0.28" />
            <path d="M10.5 49.2h27" stroke="#2f1d0c" strokeWidth="1" strokeLinecap="round" opacity="0.55" />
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
            aria-label="Flip ID badge: drag, tap, or press to see contact info"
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
                  </span>

                  <span className={styles.frontPlate}>
                    <span className={styles.frontMeta}>
                      <span className={styles.frontName}>{personalInfo.name}</span>
                      <span className={styles.frontRole}>{personalInfo.title}</span>
                    </span>
                    <span className={styles.monogram} aria-hidden="true">AW</span>
                  </span>
                </span>

                {/* Back: connect side with skills + contact details */}
                <span className={`${styles.face} ${styles.back}`}>
                  <span className={styles.backMark} aria-hidden="true">
                    <span className={styles.backMarkWrap}>
                      <span className={styles.backMarkMono}>AW</span>
                    </span>
                  </span>
                  <span className={styles.slot} aria-hidden="true" />

                  <span className={styles.backContent}>
                    <span className={styles.backOverline}>Portfolio · ID Card</span>

                    <span className={styles.backTitle}>
                      <span className={styles.backTitleFirst}>Let’s</span>
                      <span className={styles.backTitleAccent}>Connect</span>
                    </span>

                    <span className={styles.backStack}>Flutter · MERN · Cross-Platform</span>
                    <span className={styles.backRule} aria-hidden="true" />

                    <span className={styles.contactCard}>
                      <span className={styles.contactRow}>
                        <span className={styles.contactLabel}>Email</span>
                        <span className={styles.contactValue}>{personalInfo.email}</span>
                      </span>
                      <span className={styles.contactDivider} aria-hidden="true" />
                      <span className={styles.contactRow}>
                        <span className={styles.contactLabel}>Based in</span>
                        <span className={styles.contactValue}>{BADGE_LOCATION}</span>
                      </span>
                    </span>

                    <span className={styles.socialLabel}>Find me online</span>
                    <span className={styles.socialRow} aria-hidden="true">
                      <span className={styles.socialChip}>
                        <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
                          <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12v3.15c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                        </svg>
                      </span>
                      <span className={styles.socialChip}>
                        <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
                          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.71h.05c.53-.95 1.83-1.96 3.77-1.96 4.03 0 4.78 2.55 4.78 5.87V21h-4v-5.5c0-1.31-.03-3-1.87-3-1.87 0-2.15 1.4-2.15 2.9V21h-4V9Z" />
                        </svg>
                      </span>
                      <span className={styles.socialChip}>
                        <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
                          <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
                        </svg>
                      </span>
                      <span className={styles.socialChip}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" focusable="false">
                          <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
                          <circle cx="12" cy="12" r="4.1" />
                          <circle cx="17.1" cy="6.9" r="1.15" fill="currentColor" stroke="none" />
                        </svg>
                      </span>
                    </span>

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
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 2v6h-6" />
          <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
          <path d="M3 22v-6h6" />
          <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
        </svg>
        <span>{flipped ? 'Tap to flip back' : 'Drag or tap to flip'}</span>
      </button>
    </div>
  );
}
