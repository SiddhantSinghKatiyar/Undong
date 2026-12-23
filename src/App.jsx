import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

// Import Modular Components
import Header from './components/Header';
import Footer from './components/Footer';
import CurtainWipe from './components/CurtainWipe';
import HomeView from './components/HomeView';
import ClassesView from './components/ClassesView';

import AboutView from './components/AboutView';
import JoinView from './components/JoinView';




function App() {
  // Navigation & Curtain Router States
  const [activeView, setActiveView] = useState('home');
  const [pendingView, setPendingView] = useState(null);
  const [curtainActive, setCurtainActive] = useState(false);
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAboutSection, setActiveAboutSection] = useState('intro');
  const [prevActiveView, setPrevActiveView] = useState(activeView);

  const [isMobile, setIsMobile] = useState(false);
  const [classesInView, setClassesInView] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto transition activeView to 'home' and scroll if resized to mobile
  useEffect(() => {
    if (isMobile && activeView === 'classes') {
      setActiveView('home');
      setTimeout(() => {
        const element = document.getElementById('classes');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [isMobile, activeView]);

  if (activeView !== prevActiveView) {
    setPrevActiveView(activeView);
    if (activeView !== 'about') {
      setActiveAboutSection('intro');
    }
  }

  useEffect(() => {
    document.body.style.backgroundColor = '#ffffff';
  }, [activeView]);

  // Notifications State
  const [toasts, setToasts] = useState([]);

  const [isAtBottom, setIsAtBottom] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.innerHeight + window.scrollY;
      const totalHeight = document.documentElement.scrollHeight;
      // Trigger when we are within 160px of the bottom (footer height zone)
      if (totalHeight - scrollPosition < 160) {
        setIsAtBottom(true);
      } else {
        setIsAtBottom(false);
      }

      // Check if #classes is in view
      const classesElement = document.getElementById('classes');
      if (classesElement) {
        const rect = classesElement.getBoundingClientRect();
        // Section is in view if top is past half of screen and bottom hasn't scrolled completely out
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          setClassesInView(true);
        } else {
          setClassesInView(false);
        }
      } else {
        setClassesInView(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  // Display toast alerts
  const showToast = (title, desc, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, desc, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // View transition curtain router trigger
  const handleViewChange = (viewName, aboutSection = null) => {
    if (viewName === 'classes' && isMobile) {
      // On mobile, "Why Choose Us" is directly below hero on homepage.
      setActiveView('home');
      setMobileMenuOpen(false);
      setTimeout(() => {
        const element = document.getElementById('classes');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return;
    }

    if (viewName === 'about') {
      if (activeView === 'about') {
        if (aboutSection) {
          setActiveAboutSection(aboutSection);
        }
        window.scrollTo({ top: 0 });
        return;
      }
      if (aboutSection) {
        setActiveAboutSection(aboutSection);
      }
      setActiveView('about');
      window.scrollTo({ top: 0 });
      return;
    }

    if (viewName === activeView) return;
    setActiveView(viewName);
    window.scrollTo({ top: 0 });
  };


  return (
    <div style={{ position: 'relative' }}>

      {/* DYNAMIC FLOATING GLASS BACKGROUND BLOBS */}
      <div className="bg-floating-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* TOASTS POPUP CONTAINER */}
      <div className="toast-container">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div 
              key={toast.id} 
              className="toast"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            >
              <div className="toast-icon">
                {toast.type === 'success' ? '✦' : '⚠️'}
              </div>
              <div className="toast-body">
                <div className="toast-title">{toast.title}</div>
                <div className="toast-desc">{toast.desc}</div>
              </div>
              <button className="toast-close" onClick={() => removeToast(toast.id)}>
                <X size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* AWWWARDS-STANDARD skewed page wipe curtain loader - Commented out for smooth luxurious page transition */}
      {/* 
      <CurtainWipe 
        active={curtainActive} 
        pendingView={pendingView} 
        onAnimationComplete={() => {
          if (pendingView) {
            setActiveView(pendingView);
            setPendingView(null);
            window.scrollTo({ top: 0 });
            setTimeout(() => {
              setCurtainActive(false);
            }, 100);
          }
        }}
      />
      */}

      {/* NAVIGATION BAR (HEADER) */}
      <Header 
        activeView={activeView}
        activeAboutSection={activeAboutSection}
        handleViewChange={handleViewChange}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        scrolled={true}
        isMobile={isMobile}
        classesInView={classesInView}
      />

      {/* MAIN VIEW CONTROLLER (ANIMATED SWITCHING BETWEEN SECTIONS) */}
      <div style={{ minHeight: 'calc(100vh - 400px)' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeView === 'home' && (
              <>
                <HomeView handleViewChange={handleViewChange} />
                {isMobile && (
                  <ClassesView handleViewChange={handleViewChange} />
                )}
              </>
            )}

            {activeView === 'classes' && !isMobile && (
              <ClassesView handleViewChange={handleViewChange} />
            )}

            {activeView === 'about' && (
              <AboutView handleViewChange={handleViewChange} activeSection={activeAboutSection} />
            )}

            {activeView === 'join' && (
              <JoinView />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* FOOTER & NEWSLETTER BANNER */}
      <Footer 
        handleViewChange={handleViewChange}
        showToast={showToast}
      />

      {/* FLOATING WHATSAPP BUTTON (Rendered on all pages except the Homepage) */}
      {activeView !== 'home' && (
        <a
          href="https://wa.me/917208129409?text=Hi%20UNDONG!%20I%27d%20like%20to%20know%20more"
          target="_blank"
          rel="noopener noreferrer"
          className={`whatsapp-overall-float ${isAtBottom ? 'scrolled-to-bottom' : ''}`}
          aria-label="Chat on WhatsApp"
        >
          {/* Concentric pulsing sonar rings */}
          <div className="whatsapp-pulse-ring ring-1"></div>
          <div className="whatsapp-pulse-ring ring-2"></div>
          
          {/* Main green icon circle */}
          <div className="whatsapp-float-icon-wrap">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.46h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </div>
        </a>
      )}
    </div>
  );
}

export default App;
