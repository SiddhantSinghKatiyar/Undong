import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AthleteForm from './AthleteForm';
import SchoolForm from './SchoolForm';
import CoachForm from './CoachForm';

// High-fidelity brush stroke coordinates and settings for a dry-brush paint effect
const PURPLE_BRUSH_PATHS = [
  { d: "M -50 -10 C 80 40, 200 80, 380 110", strokeWidth: 14, opacity: 0.25, delay: 0.1 },
  { d: "M -40 -30 C 100 30, 220 70, 400 100", strokeWidth: 10, opacity: 0.4, delay: 0.2 },
  { d: "M -60 10 C 60 50, 180 95, 360 125", strokeWidth: 18, opacity: 0.15, delay: 0 },
  { d: "M -30 -50 C 120 20, 240 60, 420 90", strokeWidth: 8, opacity: 0.35, delay: 0.3 },
  { d: "M -20 -70 C 140 10, 260 50, 440 80", strokeWidth: 5, opacity: 0.5, delay: 0.4 },
  // Fine bristle lines
  { d: "M -50 0 C 90 45, 210 85, 390 115", strokeWidth: 2, opacity: 0.65, dash: "120 10 40 10", delay: 0.15 },
  { d: "M -45 -20 C 110 35, 230 75, 410 105", strokeWidth: 3, opacity: 0.5, dash: "80 15 30 5", delay: 0.25 },
  { d: "M -55 20 C 70 55, 190 100, 370 130", strokeWidth: 2.5, opacity: 0.45, dash: "100 20 50 10", delay: 0.05 },
  { d: "M -35 -40 C 130 25, 250 65, 430 95", strokeWidth: 1.5, opacity: 0.75, dash: "140 8 20 8", delay: 0.35 },
  { d: "M -25 -60 C 150 15, 270 55, 450 85", strokeWidth: 2, opacity: 0.6, dash: "90 12 40 8", delay: 0.45 }
];

const LIME_BRUSH_PATHS = [
  { d: "M 550 -10 C 420 40, 300 80, 120 110", strokeWidth: 14, opacity: 0.25, delay: 0.1 },
  { d: "M 540 -30 C 400 30, 280 70, 100 100", strokeWidth: 10, opacity: 0.4, delay: 0.2 },
  { d: "M 560 10 C 440 50, 320 95, 140 125", strokeWidth: 18, opacity: 0.15, delay: 0 },
  { d: "M 530 -50 C 380 20, 260 60, 80 90", strokeWidth: 8, opacity: 0.35, delay: 0.3 },
  { d: "M 520 -70 C 360 10, 240 50, 60 80", strokeWidth: 5, opacity: 0.5, delay: 0.4 },
  // Fine bristle lines
  { d: "M 550 0 C 410 45, 290 85, 110 115", strokeWidth: 2, opacity: 0.65, dash: "120 10 40 10", delay: 0.15 },
  { d: "M 545 -20 C 390 35, 270 75, 90 105", strokeWidth: 3, opacity: 0.5, dash: "80 15 30 5", delay: 0.25 },
  { d: "M 555 20 C 430 55, 310 100, 130 130", strokeWidth: 2.5, opacity: 0.45, dash: "100 20 50 10", delay: 0.05 },
  { d: "M 535 -40 C 370 25, 250 65, 70 95", strokeWidth: 1.5, opacity: 0.75, dash: "140 8 20 8", delay: 0.35 },
  { d: "M 525 -60 C 350 15, 230 55, 50 85", strokeWidth: 2, opacity: 0.6, dash: "90 12 40 8", delay: 0.45 }
];

const PATHWAYS = [
  {
    id: '01',
    title: 'ATHLETE',
    description: 'Unlock your potential, track your progress, and access elite athletic pathways.',
    color: '#E8B8F0', // Light Pinkish Purple
    link: 'https://forms.gle/cWMCvG8WNnmDLJnY6',
    joinText: 'Start My Athlete Journey',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="4" r="2" />
        <path d="M10 8c1.5-1 3.5-1.5 5.5-1l3 1.5" />
        <path d="M12 7.5L15 11l-3 4.5H8.5" />
        <path d="M15 11h2.5l2.5-3" />
        <path d="M13.5 13.5L15 18l4 3.5" />
      </svg>
    )
  },
  {
    id: '02',
    title: 'SCHOOL',
    description: 'Elevate physical education with technology-led training, and build sports leagues on campus.',
    color: '#D4E84A', // Light Yellow-Green
    link: 'https://forms.gle/M4utGDrs2nQoSEj2A',
    joinText: 'Register My School',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 14v6a1 1 0 0 0 1 1h4V12H4a1 1 0 0 0-1 2z" />
        <path d="M21 14v6a1 1 0 0 1-1 1h-4V12h4a1 1 0 0 1 1 2z" />
        <path d="M8 21V9a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v12" />
        <path d="M8 9l4-4 4 4" />
        <path d="M11 21v-4h2v4" />
        <circle cx="12" cy="12" r="1.5" />
        <path d="M5.5 15v2M18.5 15v2" />
      </svg>
    )
  },
  {
    id: '03',
    title: 'COACH',
    description: 'Get certified, access structured plans, and impact next-generation sport development.',
    color: '#6B6BD6', // Indigo / Soft Purple-Blue
    link: 'https://forms.gle/T6uLo8vJhAYKN4Y8A',
    joinText: 'Apply to Coach',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="3" cy="12" r="1.5" />
        <path d="M11 12a5 5 0 1 0-5 5h3a5 5 0 0 0 2-5z" />
        <path d="M11 9.5h8a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-3" />
        <path d="M16 14.5v2h3v-2" />
        <path d="M13 9.5v2h2v-2z" />
      </svg>
    )
  }
];

const getDarkerShade = (color) => {
  switch (color) {
    case '#E8B8F0':
      return '#884C91'; // Darker lavender/pink
    case '#D4E84A':
      return '#6A8204'; // Darker lime
    case '#6B6BD6':
      return '#3E3EAD'; // Darker indigo
    default:
      return 'var(--dark)';
  }
};

const getCtaButtonTextColor = (color) => {
  switch (color) {
    case '#E8B8F0':
      return '#783A82'; // Deep purple
    case '#D4E84A':
      return '#5A6F00'; // Deep green
    case '#6B6BD6':
      return '#3E3EAD'; // Indigo
    default:
      return '#111111';
  }
};

export default function JoinView() {
  const [activeForm, setActiveForm] = useState(null);

  const handleCardClick = (formType) => {
    setActiveForm(formType);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseForm = () => {
    setActiveForm(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.4
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 85, damping: 14 }
    }
  };

  const textStaggerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div className="join-page-container">
      {/* Stylesheet Injection for Pixel-Perfect Layout & Skew Contours */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .join-page-container {
          background: #FAF9F6;
          color: var(--dark);
          min-height: 100vh;
          padding: 110px 24px 130px 24px;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
        }

        .join-page-container::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(0, 0, 0, 0.02) 1.5px, transparent 1.5px);
          background-size: 24px 24px;
          opacity: 0.65;
          pointer-events: none;
          z-index: 0;
        }

        .join-page-header {
          text-align: center;
          max-width: 800px;
          margin-bottom: 70px;
          position: relative;
          z-index: 10;
        }

        .join-page-label {
          font-family: var(--font-outfit), var(--font-dm);
          font-weight: 800;
          font-size: 13.5px;
          letter-spacing: 3px;
          color: #5B3DF5;
          margin-bottom: 16px;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        .join-page-title {
          font-family: var(--font-bebas);
          font-size: clamp(48px, 6vw, 76px);
          line-height: 0.95;
          color: var(--dark);
          margin: 0 0 22px 0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .join-page-desc {
          font-family: var(--font-dm);
          font-size: clamp(14.5px, 1.8vw, 16px);
          line-height: 1.6;
          color: #555;
          max-width: 590px;
          margin: 0 auto;
        }

        .pathways-container {
          display: flex;
          flex-direction: column;
          gap: 28px;
          width: 100%;
          max-width: 980px;
          position: relative;
          z-index: 10;
        }

        .pathway-card-wrapper {
          transition: all 0.3s ease;
        }

        .pathway-card-wrapper:hover {
        }

        .pathway-card {
          display: flex;
          background: #ffffff;
          border-radius: 16px;
          height: 135px;
          overflow: hidden;
          position: relative;
          text-decoration: none;
          border: none;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          width: 100%;
          text-align: left;
          padding: 0;
          outline: none;
          cursor: pointer;
        }

        .pathway-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.08);
        }

        .card-accent-line {
          width: 6px;
          height: 100%;
          flex-shrink: 0;
        }

        .card-left-section {
          display: flex;
          align-items: center;
          padding: 0 24px 0 32px;
          flex: 1;
        }

        .card-number {
          font-family: var(--font-bebas);
          font-size: 44px;
          font-weight: 800;
          width: 48px;
          flex-shrink: 0;
          text-align: center;
        }

        .card-divider {
          width: 1px;
          height: 52px;
          background: #EAEAEA;
          margin: 0 28px;
          flex-shrink: 0;
        }

        .card-icon-wrap {
          margin-right: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .card-details-wrap {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .card-title {
          font-family: var(--font-bebas);
          font-size: 26px;
          font-weight: 800;
          letter-spacing: 0.5px;
          margin: 0;
          text-transform: uppercase;
        }

        .card-desc {
          font-family: var(--font-dm);
          font-size: 13.5px;
          line-height: 1.5;
          font-weight: 700;
          color: #444;
          margin: 0;
          max-width: 340px;
        }

        .card-graphic-wrapper {
          display: flex;
          height: 100%;
          flex-shrink: 0;
        }

        .card-image-panel {
          width: 300px;
          height: 100%;
          position: relative;
          overflow: hidden;
          clip-path: polygon(45px 0, 100% 0, calc(100% - 45px) 100%, 0 100%);
          z-index: 1;
        }

         .card-image-panel img {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          display: block !important;
        }

        .card-image-text {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          padding: 0 45px;
          text-align: center;
          user-select: none;
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .card-cta-button {
          background: #ffffff;
          border-radius: 100px;
          padding: 10px 24px;
          font-family: var(--font-dm);
          font-size: clamp(11.5px, 1.4vw, 14px);
          font-weight: 800;
          letter-spacing: 0.5px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          max-width: 90%;
          line-height: 1.3;
          text-align: center;
          text-transform: uppercase;
        }

        .pathway-card:hover .card-cta-button {
          transform: scale(1.05);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
        }

        .card-image-overlay {
          position: absolute;
          inset: 0;
          mix-blend-mode: multiply;
          opacity: 0.35;
          pointer-events: none;
          z-index: 2;
        }

        .card-arrow-panel {
          width: 120px;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          flex-shrink: 0;
          margin-left: -45px;
          position: relative;
          z-index: 3;
        }

        .join-footer-text-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          margin-top: 80px;
          z-index: 10;
        }

        .join-footer-line {
          width: 24px;
          height: 3px;
          background: #C4D600;
          border-radius: 2px;
        }

        .join-footer-text {
          font-family: var(--font-dm);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 3px;
          color: #888;
          text-align: center;
          text-transform: uppercase;
        }

        /* Brush strokes background positioning */
        .brush-left {
          position: absolute;
          top: -40px;
          left: -40px;
          width: 38vw;
          max-width: 520px;
          pointer-events: none;
          z-index: 1;
        }
        .brush-right {
          position: absolute;
          top: -40px;
          right: -40px;
          width: 38vw;
          max-width: 520px;
          pointer-events: none;
          z-index: 1;
        }

        @media (max-width: 1024px) {
          .join-page-container {
            padding: 80px 16px 80px 16px;
          }
          
          .join-page-header {
            margin-bottom: 45px;
          }
          
          .pathways-container {
            gap: 20px;
          }
          
          .pathway-card {
            height: auto;
            flex-direction: column;
            border-radius: 16px;
            border: none;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
          }
          
          .card-accent-line {
            width: 100%;
            height: 6px;
          }
          
          .card-left-section {
            padding: 24px 20px;
            width: 100%;
          }
          
          .card-divider {
            height: 36px;
            margin: 0 16px;
          }
          
          .card-number {
            font-size: 32px;
            width: auto;
          }
          
          .card-icon-wrap {
            margin-right: 16px;
          }
          
          .card-title {
            font-size: 22px;
          }
          
          .card-desc {
            max-width: 100%;
            font-size: 13px;
          }
          
          .card-graphic-wrapper {
            width: 100%;
            height: 120px;
            display: flex;
          }
          
          .card-image-panel {
            flex: 1;
            width: auto;
            clip-path: polygon(0 0, 100% 0, calc(100% - 30px) 100%, 0 100%);
          }
          
          .card-arrow-panel {
            width: 80px;
            margin-left: -30px;
          }
        }
      `}} />

      {/* Decorative Brush Stroke Graphics (Top Left & Right) */}
      {/* Left Purple Sweep */}
      <svg className="brush-left" viewBox="0 0 500 250">
        <defs>
          <linearGradient id="purpleBrushGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5B3DF5" stopOpacity="0.75" />
            <stop offset="70%" stopColor="#5B3DF5" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#5B3DF5" stopOpacity="0" />
          </linearGradient>
        </defs>
        {PURPLE_BRUSH_PATHS.map((path, idx) => (
          <motion.path
            key={`purple-brush-${idx}`}
            d={path.d}
            fill="none"
            stroke="url(#purpleBrushGrad)"
            strokeWidth={path.strokeWidth}
            strokeLinecap="round"
            strokeDasharray={path.dash || "none"}
            custom={path}
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: (p) => ({
                pathLength: 1,
                opacity: p.opacity,
                transition: {
                  pathLength: { type: 'spring', stiffness: 22, damping: 10, delay: p.delay },
                  opacity: { duration: 0.6, delay: p.delay }
                }
              })
            }}
            initial="hidden"
            animate="visible"
          />
        ))}
      </svg>

      {/* Right Lime Sweep */}
      <svg className="brush-right" viewBox="0 0 500 250">
        <defs>
          <linearGradient id="limeBrushGrad" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C4D600" stopOpacity="0.75" />
            <stop offset="70%" stopColor="#C4D600" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#C4D600" stopOpacity="0" />
          </linearGradient>
        </defs>
        {LIME_BRUSH_PATHS.map((path, idx) => (
          <motion.path
            key={`lime-brush-${idx}`}
            d={path.d}
            fill="none"
            stroke="url(#limeBrushGrad)"
            strokeWidth={path.strokeWidth}
            strokeLinecap="round"
            strokeDasharray={path.dash || "none"}
            custom={path}
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: (p) => ({
                pathLength: 1,
                opacity: p.opacity,
                transition: {
                  pathLength: { type: 'spring', stiffness: 22, damping: 10, delay: p.delay },
                  opacity: { duration: 0.6, delay: p.delay }
                }
              })
            }}
            initial="hidden"
            animate="visible"
          />
        ))}
      </svg>

      <AnimatePresence mode="wait">
        {activeForm === null ? (
          <motion.div
            key="pathways-selection"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            {/* Main Header */}
            <div className="join-page-header">
              <motion.div
                className="join-page-label"
                variants={textStaggerVariants}
                initial="hidden"
                animate="visible"
              >
                <span style={{ color: '#C4D600', fontWeight: '900', marginRight: '2px' }}>//</span>
                START YOUR PATHWAY
              </motion.div>

              <motion.h1
                className="join-page-title"
                variants={textStaggerVariants}
                initial="hidden"
                animate="visible"
              >
                JOIN THE ECOSYSTEM
              </motion.h1>

              <motion.p
                className="join-page-desc"
                variants={textStaggerVariants}
                initial="hidden"
                animate="visible"
              >
                Select your pathway to unlock India's first School Performance Ecosystem integrating Sports, Fitness, Nutrition, and Mindset.
              </motion.p>
            </div>

            {/* Pathways Cards Grid */}
            <motion.div
              className="pathways-container"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {PATHWAYS.map((pillar) => (
                <motion.div
                  key={pillar.id}
                  className="pathway-card-wrapper"
                  variants={cardVariants}
                >
                  <motion.button
                    type="button"
                    onClick={() => handleCardClick(pillar.title.toLowerCase())}
                    className="pathway-card"
                    initial="initial"
                    whileHover="hover"
                    style={{
                      '--card-border-color': getDarkerShade(pillar.color)
                    }}
                  >
                    {/* Left Accent Line with width expansion hover effect */}
                    <motion.div
                      className="card-accent-line"
                      style={{ background: pillar.color }}
                      variants={{
                        initial: { width: 6 },
                        hover: { width: 9 }
                      }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    />

                    {/* Left Text details */}
                    <div className="card-left-section">
                      <div className="card-number" style={{ color: pillar.color }}>{pillar.id}</div>
                      <div className="card-divider" />
                      <div className="card-details-wrap">
                        <h3 className="card-title" style={{ color: pillar.color }}>{pillar.title}</h3>
                        <p className="card-desc">{pillar.description}</p>
                      </div>
                    </div>

                    {/* Right Graphics: Slanted Solid Color Panel & Slanted Arrow Panel */}
                    <div className="card-graphic-wrapper">
                      <div className="card-image-panel" style={{ background: pillar.color }}>
                        <div className="card-image-text">
                          <span 
                            className="card-cta-button"
                            style={{
                              color: getCtaButtonTextColor(pillar.color)
                            }}
                          >
                            {pillar.joinText}
                          </span>
                        </div>
                      </div>

                      {/* Arrow panel and horizontal shifting arrow icon */}
                      <div className="card-arrow-panel" style={{ background: pillar.color }}>
                        <motion.div
                          variants={{
                            initial: { x: 0, scale: 1 },
                            hover: { x: 6, scale: 1.08 }
                          }}
                          transition={{ type: "spring", stiffness: 260, damping: 14 }}
                        >
                          <ArrowRight size={26} />
                        </motion.div>
                      </div>
                    </div>
                  </motion.button>
                </motion.div>
              ))}
            </motion.div>

            {/* Footer Text */}
            <motion.div
              className="join-footer-text-wrap"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              <motion.div
                className="join-footer-line"
                initial={{ width: 0 }}
                animate={{ width: 24 }}
                transition={{ delay: 1.3, duration: 0.5, ease: "easeOut" }}
              />
              <div className="join-footer-text">
                ONE ECOSYSTEM. ENDLESS POSSIBILITIES.
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="active-form"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: '100%' }}
          >
            {activeForm === 'athlete' && <AthleteForm onClose={handleCloseForm} />}
            {activeForm === 'school' && <SchoolForm onClose={handleCloseForm} />}
            {activeForm === 'coach' && <CoachForm onClose={handleCloseForm} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
