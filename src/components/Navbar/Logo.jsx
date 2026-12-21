import { motion } from 'framer-motion';
import styles from './Logo.module.css';

export default function Logo() {
  return (
    <motion.div
      className={styles.logoWrapper}
      whileHover="hover"
      initial="idle"
      aria-label="Wasay"
    >
      <motion.span
        className={styles.logoMark}
        variants={{
          idle: { rotate: 0, scale: 1 },
          hover: { rotate: -3, scale: 1.04 },
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      >
        <span className={styles.markSheen} aria-hidden="true" />

        <svg
          width="22"
          height="22"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.logoSvg}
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
      </motion.span>

      <span className={styles.logoText}>
        <span className={styles.name}>Wasay</span>
        <span className={styles.accentDot} aria-hidden="true" />
      </span>
    </motion.div>
  );
}
