import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import gplayImg from '../assets/gplay.png';
import aplayImg from '../assets/aplay.png';

export default function HomeView({ handleViewChange }) {
  return (
    <div>
      {/* HERO */}
      <section className="hero-section" id="home">
        {/* Background overlays/graphics (purple lens flare) */}
        <div className="hero-bg-overlay">
          <div className="hero-glow-flare"></div>
        </div>

        {/* Left-Aligned Main Content */}
        <div className="hero-main-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-logo-container"
          >
            <h1 className="hero-title-main undong-brand">UNDONG</h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="hero-description-text"
          >
            India’s first school sports performance ecosystem
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="hero-btn-container"
          >
            <button 
              className="btn-athlete-journey" 
              onClick={() => handleViewChange('join')}
              data-hover="join"
            >
              Join Your Athlete Journey <ArrowRight size={18} />
            </button>
          </motion.div>

          {/* App download badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="app-download-container"
          >
            <a 
              href="https://play.google.com/store" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="app-badge-btn"
              aria-label="Get it on Google Play Store"
            >
              <img src={gplayImg} alt="Get it on Google Play" />
            </a>

            <a 
              href="https://www.apple.com/app-store" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="app-badge-btn"
              aria-label="Download on the Apple App Store"
            >
              <img src={aplayImg} alt="Download on the App Store" />
            </a>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
