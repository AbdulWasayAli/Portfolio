import { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import styles from './SplashScreen.module.css';

export default function SplashScreen({ onFinish }) {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    // 5.5s full cinematic viewing time: smooth continuous line loading then graceful fade out
    const timer = setTimeout(() => {
      setIsFadingOut(true);
      setTimeout(() => {
        onFinish();
      }, 800);
    }, 5500);

    return () => clearTimeout(timer);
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
      
      {/* Main Center Stage */}
      <div className={styles.content}>
        <div className={styles.nameWrapper}>
          {/* Geometric 'W' Monogram with Stroke-Draw Intro */}
          <div className={styles.monogramBox} aria-hidden="true">
            <svg
              width="52"
              height="52"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.monogramSvg}
            >
              <defs>
                <linearGradient id="splashWGrad1" x1="4" y1="6" x2="28" y2="26" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="50%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#00e5ff" />
                </linearGradient>
                <linearGradient id="splashWGrad2" x1="16" y1="10" x2="28" y2="26" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#00e5ff" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
              <path
                d="M5 8L11 24L16 13"
                stroke="url(#splashWGrad1)"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={styles.monogramStroke1}
              />
              <path
                d="M16 13L21 24L27 8"
                stroke="url(#splashWGrad2)"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={styles.monogramStroke2}
              />
              <circle cx="16" cy="13" r="1.8" fill="#00e5ff" className={styles.monogramDot} />
            </svg>
          </div>

          <h1 className={styles.name}>ABDUL WASAY ALI</h1>
          <span className={styles.roleSubtitle}>SOFTWARE ENGINEER</span>
          
          {/* Continuous Full-Width Loading Track */}
          <div className={styles.loadingTrack}>
            <div className={styles.loadingProgress} />
          </div>
        </div>
      </div>

      <button className={styles.skipButton} onClick={handleSkip}>
        Skip Intro
      </button>
    </div>
  );
}
