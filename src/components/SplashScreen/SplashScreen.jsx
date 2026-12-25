import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import styles from './SplashScreen.module.css';

// Intro hold before the curtain lifts — long enough for visitors to take in the brand
const HOLD_MS = 3500;
const EXIT_MS = 700; // keep in sync with .splashContainer transition

export default function SplashScreen({ onFinish }) {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const { theme } = useTheme();
  const onFinishRef = useRef(onFinish);
  const dismissingRef = useRef(false);
  const exitTimerRef = useRef(null);
  const finishTimerRef = useRef(null);

  // Layout effect so the countdown starts the moment the intro paints,
  // keeping JS timing aligned with the CSS reveal on slow devices.
  useLayoutEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  const dismiss = useCallback(() => {
    if (dismissingRef.current) return;
    dismissingRef.current = true;
    clearTimeout(exitTimerRef.current);
    setIsFadingOut(true);
    finishTimerRef.current = setTimeout(() => {
      onFinishRef.current?.();
    }, EXIT_MS);
  }, []);

  useLayoutEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    exitTimerRef.current = setTimeout(dismiss, HOLD_MS);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      clearTimeout(exitTimerRef.current);
      clearTimeout(finishTimerRef.current);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dismiss]);

  return (
    <div
      className={`${styles.splashContainer} ${isFadingOut ? styles.fadeOut : ''}`}
      data-theme={theme}
      aria-hidden="true"
      onClick={dismiss}
    >
      <div className={styles.backdrop} />

      <div className={styles.content}>
        <div className={styles.markWrap}>
          <span className={styles.markHalo} />
          <span className={styles.mark}>
            <span className={styles.markSheen} />
            <svg
              className={styles.markSvg}
              width="34"
              height="34"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7 9.5L12.25 22.5L16 14.2L19.75 22.5L25 9.5"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        <div className={styles.name}>
          <span className={styles.word}><span>Abdul</span></span>
          <span className={`${styles.word} ${styles.wordAccent}`}><span>Wasay</span></span>
          <span className={styles.word}><span>Ali</span></span>
        </div>

        <div className={styles.role}>
          <span className={styles.roleRule} />
          <span className={styles.roleText}>Software Engineer</span>
          <span className={styles.roleRule} />
        </div>

        <div className={styles.loaderTrack}>
          <span className={styles.loaderFill} />
        </div>
      </div>
    </div>
  );
}
