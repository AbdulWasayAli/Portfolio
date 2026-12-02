import { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import styles from './SplashScreen.module.css';

export default function SplashScreen({ onFinish }) {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [progress, setProgress] = useState(0);
  const { theme } = useTheme();

  useEffect(() => {
    // Smooth precision counter 00 -> 100
    const start = performance.now();
    const duration = 4800;
    let frameId;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease-out curve so it feels natural
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    // 5.5s full cinematic viewing time: smooth continuous line loading then curtain slide-up
    const timer = setTimeout(() => {
      setProgress(100);
      setIsFadingOut(true);
      setTimeout(() => {
        onFinish();
      }, 800);
    }, 5500);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(timer);
    };
  }, [onFinish]);

  const handleSkip = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      onFinish();
    }, 400);
  };

  return (
    <div
      className={`${styles.splashContainer} ${isFadingOut ? styles.fadeOut : ''}`}
      data-theme={theme}
    >
      {/* Ambient Depth Orbs */}
      <div className={styles.glowingOrb} />
      <div className={styles.glowingOrb2} />

      {/* Floating Starlight Particles */}
      <div className={styles.particlesContainer}>
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} className={styles.particle} style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2.5}s`,
            animationDuration: `${3 + Math.random() * 2}s`
          }} />
        ))}
      </div>

      {/* Architectural Grid Overlay (matches main canvas) */}
      <div className={styles.fineGrid} aria-hidden="true" />

      {/* Top Editorial Corner Tag */}
      <div className={styles.topCornerMeta} aria-hidden="true">
        <span>PORTFOLIO</span>
        <span className={styles.metaDot} />
        <span>2026 EDITION</span>
      </div>

      {/* Main Center Stage */}
      <div className={styles.content}>
        <div className={styles.nameWrapper}>
          <h1 className={styles.name}>ABDUL WASAY ALI</h1>
          <span className={styles.roleSubtitle}>SOFTWARE ENGINEER</span>

          {/* Continuous Full-Width Loading Track */}
          <div className={styles.loadingTrack}>
            <div className={styles.loadingProgress} />
          </div>

          {/* Editorial Location & Precision Counter */}
          <div className={styles.progressMeta}>
            <span className={styles.progressStatus}>KARACHI · PAKISTAN</span>
            <span className={styles.progressPercent}>
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
        </div>
      </div>

      <button className={styles.skipButton} onClick={handleSkip}>
        Skip Intro
      </button>
    </div>
  );
}
