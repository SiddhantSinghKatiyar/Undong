import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Eye, Target } from 'lucide-react';

export default function AboutDirection() {
  const [isMobileOrTablet, setIsMobileOrTablet] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null); // 'vision', 'mission', or null

  const containerRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileOrTablet(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Framer Motion Scroll Parallax Effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Vision and Mission cards are aligned at the same level (no vertical scroll offset)
  const yVision = 0;
  const yMission = 0;

  // Framer Motion reveal variants
  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const visionCardVariants = {
    hidden: { opacity: 0, x: isMobileOrTablet ? 0 : -60, y: isMobileOrTablet ? 40 : 0 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 18 }
    }
  };

  const missionCardVariants = {
    hidden: { opacity: 0, x: isMobileOrTablet ? 0 : 60, y: isMobileOrTablet ? 40 : 0 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 18 }
    }
  };

  const connectorVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: 'spring', stiffness: 150, damping: 15, delay: 0.8 }
    }
  };

  const [particlesData, setParticlesData] = useState([]);

  useEffect(() => {
    const data = Array.from({ length: 15 }, () => ({
      left: `${Math.random() * 90 + 5}%`,
      top: `${Math.random() * 90 + 5}%`,
      y: [0, Math.random() * -30 - 15, 0],
      x: [0, Math.random() * 20 - 10, 0],
      duration: Math.random() * 4 + 4,
    }));
    const frame = requestAnimationFrame(() => {
      setParticlesData(data);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="direction">

      {/* SECTION HEADER */}
      <div style={{ maxWidth: '1200px', margin: '0 auto 32px auto', padding: '0 8px', width: '100%' }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={headerVariants}
        >
          <div className="section-label" style={{ color: 'var(--purple)', letterSpacing: '3px', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span style={{ fontSize: '16px', fontWeight: '800' }}>♀</span>
            OUR DIRECTION
          </div>
          <h2 className="section-title" style={{ fontSize: 'clamp(38px, 5vw, 60px)', letterSpacing: '1px', textTransform: 'uppercase', margin: 0, fontFamily: 'var(--font-bebas)', fontWeight: 'bold', color: 'var(--dark)' }}>
            VISION & MISSION
          </h2>
        </motion.div>
      </div>

      {/* DYNAMIC CARD GRID CONTAINER */}
      <motion.div
        ref={containerRef}
        className="direction-grid-wrap"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        {/* Animated Perspective Grid Background */}
        <div className="perspective-grid" />

        {/* Dynamic Drifting Background Blobs */}
        <motion.div
          className="glow-blob"
          animate={{
            x: [0, 50, -40, 0],
            y: [0, -60, 40, 0],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: 'absolute',
            width: '320px',
            height: '320px',
            background: 'radial-gradient(circle, rgba(91, 75, 255, 0.16) 0%, rgba(0,0,0,0) 70%)',
            filter: 'blur(50px)',
            top: '-50px',
            left: '5%',
            pointerEvents: 'none',
            zIndex: 0
          }}
        />

        <motion.div
          className="glow-blob"
          animate={{
            x: [0, -40, 50, 0],
            y: [0, 50, -60, 0],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: 'absolute',
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(200, 241, 53, 0.14) 0%, rgba(0,0,0,0) 70%)',
            filter: 'blur(50px)',
            bottom: '-40px',
            right: '10%',
            pointerEvents: 'none',
            zIndex: 0
          }}
        />

        {/* Floating Neon Particles */}
        {particlesData.map((pt, idx) => (
          <motion.div
            key={idx}
            style={{
              position: 'absolute',
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              background: idx % 2 === 0 ? 'var(--lime)' : 'var(--purple)',
              boxShadow: idx % 2 === 0 ? '0 0 6px var(--lime)' : '0 0 6px var(--purple)',
              left: pt.left,
              top: pt.top,
              opacity: 0.35,
              zIndex: 0
            }}
            animate={{
              y: pt.y,
              x: pt.x,
              opacity: [0.2, 0.7, 0.2]
            }}
            transition={{
              duration: pt.duration,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* SVG Connection & Particle Network Layer */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 1
          }}
        >
          {/* Faint network lines connecting floating energy dots */}
          <line x1="15%" y1="30%" x2="35%" y2="70%" stroke="rgba(91, 75, 255, 0.08)" strokeWidth="1.2" />
          <line x1="35%" y1="70%" x2="65%" y2="40%" stroke="rgba(200, 241, 53, 0.3)" strokeWidth="1.2" />
          <line x1="20%" y1="80%" x2="50%" y2="50%" stroke="rgba(91, 75, 255, 0.08)" strokeWidth="1.2" />
          <line x1="50%" y1="50%" x2="80%" y2="85%" stroke="rgba(200, 241, 53, 0.3)" strokeWidth="1.2" />

          {!isMobileOrTablet ? (
            <>
              {/* Horizontal line for desktop */}
              <line
                x1="10%"
                y1="50%"
                x2="90%"
                y2="50%"
                stroke="rgba(17, 17, 17, 0.08)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <motion.circle
                r="5"
                fill="var(--lime)"
                style={{ cy: "50%" }}
                animate={{ cx: ["10%", "90%"] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
              />
            </>
          ) : (
            <>
              {/* Vertical line for mobile */}
              <line
                x1="50%"
                y1="10%"
                x2="50%"
                y2="90%"
                stroke="rgba(17, 17, 17, 0.08)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <motion.circle
                r="5"
                fill="var(--lime)"
                style={{ cx: "50%" }}
                animate={{ cy: ["10%", "90%"] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
              />
            </>
          )}
        </svg>

        {/* LEFT CARD – VISION */}
        <motion.div
          className="direction-card vision-card-premium"
          variants={visionCardVariants}
          style={{ y: yVision }}
          onMouseEnter={() => setHoveredCard('vision')}
          onMouseLeave={() => setHoveredCard(null)}
        >
          {/* Giant background translucent text */}
          <div className="card-watermark vision-watermark">
            VISION
          </div>

          {/* Shimmer Overlay on hover */}
          <AnimatePresence>
            {hoveredCard === 'vision' && (
              <motion.div
                initial={{ left: '-100%' }}
                animate={{ left: '100%' }}
                exit={{ left: '100%' }}
                transition={{ duration: 0.85, ease: "easeInOut" }}
                style={{
                  position: 'absolute',
                  top: 0,
                  width: '50%',
                  height: '100%',
                  background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.08), transparent)',
                  pointerEvents: 'none',
                  zIndex: 1
                }}
              />
            )}
          </AnimatePresence>

          {/* Card Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 2 }}>
            <motion.div
              className="direction-card-icon-wrap"
              animate={{ rotate: hoveredCard === 'vision' ? 360 : 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
            >
              <Eye size={24} />
            </motion.div>
          </div>

          {/* Card Body */}
          <div style={{ marginTop: '24px', position: 'relative', zIndex: 2 }}>
            <h3 style={{
              fontFamily: 'var(--font-bebas)',
              fontSize: '44px',
              letterSpacing: '0.5px',
              marginBottom: '12px',
              color: 'var(--dark)'
            }}>
              VISION
            </h3>
            <p style={{ fontSize: '14.5px', fontFamily: 'var(--font-dm)', fontWeight: '500', lineHeight: '1.6', color: 'var(--dark)', opacity: 0.85, margin: '0 0 32px 0' }}>
              Redefines the future of school sports by creating a generation of disciplined, high-performing, and future-ready athletes.
            </p>
          </div>

          {/* Sparkle decorative icon bottom-left */}
        </motion.div>

        {/* CENTER CONNECTOR WITH RADIAL RIPPLES */}
        <div className="direction-connector-wrapper">
          <div className="connector-ripple">
            <span className="ripple-ring"></span>
            <span className="ripple-ring"></span>
            <span className="ripple-ring"></span>
          </div>
          <motion.div
            className="direction-connector"
            variants={connectorVariants}
            whileHover={{ scale: 1.15 }}
            animate={{
              y: isMobileOrTablet ? 0 : [0, -4, 0],
            }}
            transition={{
              y: { repeat: Infinity, duration: 3, ease: "easeInOut" }
            }}
          >
            <div className="direction-connector-dot" />
          </motion.div>
        </div>

        {/* RIGHT CARD – MISSION */}
        <motion.div
          className="direction-card mission-card-premium"
          variants={missionCardVariants}
          style={{ y: yMission }}
          onMouseEnter={() => setHoveredCard('mission')}
          onMouseLeave={() => setHoveredCard(null)}
        >
          {/* Giant background translucent text */}
          <div className="card-watermark mission-watermark">
            MISSION
          </div>

          {/* Glowing pulse background on hover */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '24px',
              background: hoveredCard === 'mission' ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0)',
              filter: 'blur(16px)',
              zIndex: -1,
              transition: 'background 0.4s ease'
            }}
          />

          {/* Card Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 2 }}>
            <motion.div
              className="direction-card-icon-wrap"
              animate={{ rotate: hoveredCard === 'mission' ? 15 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <Target size={24} />
            </motion.div>
          </div>

          {/* Card Body */}
          <div style={{ marginTop: '24px', position: 'relative', zIndex: 2 }}>
            <h3 style={{
              fontFamily: 'var(--font-bebas)',
              fontSize: '44px',
              letterSpacing: '0.5px',
              marginBottom: '12px',
              color: 'var(--dark)'
            }}>
              MISSION
            </h3>
            <p style={{ fontSize: '14.5px', fontFamily: 'var(--font-dm)', fontWeight: '500', lineHeight: '1.6', color: 'var(--dark)', opacity: 0.85, margin: '0 0 32px 0' }}>
              To create structured pathways that help athletes maximize performance, develop discipline, improve wellness, and achieve long-term athletic success.
            </p>
          </div>

        </motion.div>

      </motion.div>

    </section>
  );
}
