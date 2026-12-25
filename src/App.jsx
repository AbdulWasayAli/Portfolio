import { useEffect, useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Experience from './components/Experience/Experience';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import GitHubStats from './components/GitHubStats/GitHubStats';
import Contact from './components/Contact/Contact';
import InteractiveBrandBanner from './components/InteractiveBrandBanner/InteractiveBrandBanner';
import Footer from './components/Footer/Footer';
import FloatingControls from './components/FloatingControls/FloatingControls';
import FloatingRobot from './components/FloatingRobot/FloatingRobot';
import { ThemeProvider } from './context/ThemeContext';
import { Routes, Route, useLocation } from 'react-router-dom';
import NotFound from './pages/NotFound';
import ProjectDetail from './pages/ProjectDetail';
import { motion, useScroll, useSpring } from 'framer-motion';
import SplashScreen from './components/SplashScreen/SplashScreen';
import AtmosphericBackground from './components/AtmosphericBackground/AtmosphericBackground';
import './styles/globals.css';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 800,
    damping: 35,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="scroll-progress-bar"
      style={{ scaleX }}
    />
  );
}

function ScrollRevealInit() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}

const SPLASH_SEEN_KEY = 'wasay_splash_seen';

function shouldShowSplash(isHomePage) {
  if (!isHomePage) return false;
  try {
    if (sessionStorage.getItem(SPLASH_SEEN_KEY)) return false;
  } catch {
    // Storage can be unavailable in private/locked-down browsers: show once.
  }
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  return true;
}

function App() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const [showSplash, setShowSplash] = useState(() => shouldShowSplash(isHomePage));

  const handleSplashFinish = () => {
    try {
      sessionStorage.setItem(SPLASH_SEEN_KEY, 'true');
    } catch {
      // Ignore storage errors; the intro is already complete.
    }
    setShowSplash(false);
  };

  useEffect(() => {
    if (isHomePage && !showSplash && location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
    }
  }, [isHomePage, showSplash, location.hash]);

  return (
    <ThemeProvider>
      {isHomePage && showSplash && <SplashScreen onFinish={handleSplashFinish} />}
      <Routes>
        <Route path="/" element={
          <>

            <ScrollProgress />
            <AtmosphericBackground />
            <Navbar />
            <main>
              <Hero />
              <About />
              <Experience />
              <Skills />
              <Projects />
              <GitHubStats />
              <Contact />
              <InteractiveBrandBanner />
              <ScrollRevealInit />
            </main>
            <Footer />
            <FloatingControls />
            <FloatingRobot />
          </>
        } />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
