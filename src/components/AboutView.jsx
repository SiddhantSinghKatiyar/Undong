import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AboutIntroduction from './AboutIntroduction';
import AboutDirection from './AboutDirection';
import AboutLeadership from './AboutLeadership';
import BlogsView from './BlogsView';

export default function AboutView({ handleViewChange, activeSection }) {
  // Magnetic CTA Button coordinates tracking
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMagnetMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setCoords({ x: x * 0.28, y: y * 0.28 }); // 28% pull strength
  };

  const handleMagnetLeave = () => {
    setCoords({ x: 0, y: 0 });
  };

  return (
    <div style={{ background: '#fafafa', color: 'var(--dark)', overflow: 'hidden' }}>
      
      {activeSection === 'intro' && <AboutIntroduction />}
      {activeSection === 'direction' && <AboutDirection />}
      {activeSection === 'leadership' && <AboutLeadership />}
      {activeSection === 'blogs' && <BlogsView />}

      {/* DYNAMIC CLOSING BANNER */}
      <section className="about-closing-banner">
        {/* Animated background glows */}
        <motion.div 
          className="about-closing-banner-glow-1"
          animate={{
            x: [0, 40, -40, 0],
            y: [0, -30, 30, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          style={{ top: '-10%', left: '20%' }}
        />
        
        <motion.div 
          className="about-closing-banner-glow-1"
          animate={{
            x: [0, -30, 30, 0],
            y: [0, 40, -40, 0]
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          style={{ bottom: '-10%', right: '20%', background: 'radial-gradient(circle, rgba(200, 241, 53, 0.12) 0%, transparent 70%)' }}
        />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '780px' }}>
          <h2 style={{
            fontFamily: 'var(--font-bebas)',
            fontSize: 'clamp(32px, 5vw, 48px)',
            lineHeight: '1.05',
            letterSpacing: '1px',
            marginBottom: '16px',
            textTransform: 'uppercase',
            color: 'var(--dark)'
          }}>
            WHERE DISCIPLINE, PERFORMANCE, AND GROWTH COME TOGETHER
          </h2>
          <p style={{ 
            fontFamily: 'var(--font-dm)',
            fontSize: '15.5px', 
            color: '#4f5665', 
            marginBottom: '32px',
            lineHeight: '1.6',
            maxWidth: '650px',
            margin: '0 auto 32px auto'
          }}>
            Empower your school with India's first standardized athletic development ecosystem. Get started today.
          </p>
          
          {/* Magnetic CTA Button */}
          <motion.button 
            onClick={() => handleViewChange('join')}
            className="btn-cta-premium" 
            style={{ margin: '0 auto' }}
            animate={{ x: coords.x, y: coords.y }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
            onMouseMove={handleMagnetMove}
            onMouseLeave={handleMagnetLeave}
            data-hover="join"
          >
            Join Undong <ArrowRight size={18} />
          </motion.button>
        </div>
      </section>
      
    </div>
  );
}
