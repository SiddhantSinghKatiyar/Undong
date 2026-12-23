import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, ArrowUpRight } from 'lucide-react';

import fanuragImg from '../assets/fanurag.PNG';
import fsandeepImg from '../assets/fsandeep.PNG';
import fshraddhaImg from '../assets/fshraddha.PNG';

const FOUNDERS_DATA = [
  {
    id: 1,
    name: "Anurag Shukla",
    role: "Professional Athlete",
    description: "Driven by discipline, growth, and high-performance thinking, Anurag brings a modern vision to athlete development and youth empowerment.",
    bio: <>Anurag is a professional athlete and the primary visionary behind <span className="undong-brand">UNDONG</span>. Over the course of his athletic career, he realized the massive gap in structured performance tracking and physical development at the school level in India. Driven by discipline, growth, and high-performance thinking, he co-founded <span className="undong-brand">UNDONG</span> to bring a modern, data-backed vision to athlete development, nutrition science, and youth empowerment. He oversees the implementation of our performance tracking systems across school networks, ensuring that junior athletes have the physical insights needed to reach elite levels safely.</>,
    image: fanuragImg,
    objectPosition: "38% 18%",
    linkedin: "#",
    twitter: "#",
    mail: "#",
    cardBg: "#E8B8F0"
  },
  {
    id: 2,
    name: "Sandeep Sharma",
    role: "Professional Athlete",
    description: "Dynamic fast bowler bringing precision, discipline, and relentless performance standards to the systems and experiences we build for the next generation of athletes.",
    bio: <>Sandeep is a renowned professional athlete and a dynamic fast bowler who has represented teams at the highest levels of competitive cricket. He co-founded <span className="undong-brand">UNDONG</span> to bring elite-level training discipline, physical load management, and sports engineering standards to the grassroots level. Sandeep's deep understanding of physical recovery, strength conditioning, and athlete psychology guides the development of our training regimens, helping young student-athletes build robust physical foundations and prevent injury during active growth stages.</>,
    image: fsandeepImg,
    objectPosition: "50% 18%",
    linkedin: "#",
    twitter: "#",
    mail: "#",
    cardBg: "#D4E84A"
  },
  {
    id: 3,
    name: "Shraddha Shukla",
    role: "Strategist",
    description: "Forward-thinking entrepreneur focused on building high-impact ecosystems through innovation, execution, and long-term strategic vision.",
    bio: <>Shraddha is a forward-thinking entrepreneur and the strategic core of <span className="undong-brand">UNDONG</span>. With extensive experience in corporate strategy, partnership building, and institutional management, she focuses on scaling our school sports ecosystem across India. Shraddha leads our partnerships with school associations, government sports bodies, and academies, translating our high-performance vision into sustainable business operations and nationwide athletic initiatives.</>,
    image: fshraddhaImg,
    objectPosition: "45% 18%",
    linkedin: "#",
    twitter: "#",
    mail: "#",
    cardBg: "#6B6BD6"
  }
];

export default function AboutLeadership() {
  const [selectedFounder, setSelectedFounder] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 25 } }
  };

  return (
    <section className="section" id="leadership" style={{ paddingTop: '35px', paddingBottom: '55px' }}>
      <style dangerouslySetInnerHTML={{
        __html: `
        .founders-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
          margin-top: 24px;
        }
        @media (max-width: 968px) {
          .founders-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 576px) {
          .founders-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Bio Expansion Modal Styles */
        .bio-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(6, 2, 15, 0.82);
          backdrop-filter: blur(8px);
          z-index: 1100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .bio-modal-content {
          background: var(--white);
          border: 1px solid #eaeaea;
          border-radius: 28px;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.15);
          width: 100%;
          max-width: 820px;
          overflow: hidden;
          position: relative;
          display: flex;
          flex-direction: row;
        }

        @media (max-width: 768px) {
          .bio-modal-content {
            flex-direction: column;
            max-height: 90vh;
            overflow-y: auto;
          }
          .bio-modal-img-wrap {
            height: 250px;
            width: 100% !important;
          }
          .bio-modal-body {
            width: 100% !important;
            padding: 24px !important;
          }
        }

        .bio-modal-img-wrap {
          width: 40%;
          position: relative;
          background: var(--slate-dark);
        }

        .bio-modal-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .bio-modal-body {
          width: 60%;
          padding: 36px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
        }

        .bio-modal-close {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--white);
          border: 1px solid #eaeaea;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 10px rgba(0,0,0,0.08);
          z-index: 10;
          transition: all 0.2s ease;
        }

        .bio-modal-close:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 12px rgba(0,0,0,0.12);
          background: var(--lime);
        }

        .bio-modal-name {
          font-family: var(--font-bebas);
          font-size: 38px;
          color: var(--dark);
          line-height: 1.1;
          margin-bottom: 4px;
        }

        .bio-modal-role {
          font-family: var(--font-outfit);
          font-weight: 700;
          font-size: 13px;
          color: var(--indigo);
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 16px;
        }

        .bio-modal-desc {
          font-family: var(--font-dm);
          font-size: 14.5px;
          line-height: 1.6;
          color: #444;
          margin-bottom: 24px;
        }

        /* Founder Cards Color-Matching Outlines & Shadows */
        .founder-card {
          transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) !important;
        }
        .founder-card:hover {
          transform: translateY(-5px) !important;
        }

        .founder-card-1 {
          border: none !important;
          box-shadow: 0 10px 30px rgba(161, 96, 172, 0.08) !important;
        }
        .founder-card-1:hover {
          box-shadow: 0 20px 40px rgba(161, 96, 172, 0.16) !important;
        }

        .founder-card-2 {
          border: none !important;
          box-shadow: 0 10px 30px rgba(111, 122, 7, 0.08) !important;
        }
        .founder-card-2:hover {
          box-shadow: 0 20px 40px rgba(111, 122, 7, 0.16) !important;
        }

        .founder-card-3 {
          border: none !important;
          box-shadow: 0 10px 30px rgba(42, 42, 176, 0.08) !important;
        }
        .founder-card-3:hover {
          box-shadow: 0 20px 40px rgba(42, 42, 176, 0.16) !important;
        }

        .click-arrow {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .founder-card:hover .click-arrow {
          transform: scale(1.1) rotate(45deg);
        }
      `}} />

      <div>
        <div className="section-label" style={{ margin: '0 0 8px 0' }}>
          <Heart size={14} />
          LEADERSHIP
        </div>
        <h2 style={{
          fontFamily: 'var(--font-bebas)',
          fontSize: 'clamp(44px, 5vw, 64px)',
          lineHeight: '0.95',
          margin: '0 0 16px 0',
          textTransform: 'uppercase',
          color: 'var(--dark)'
        }}>Meet Our Founders</h2>
        <p style={{
          fontSize: '15px',
          color: '#555',
          maxWidth: '650px',
          lineHeight: '1.6',
          marginBottom: '32px'
        }}>
          The visionaries behind <span className="undong-brand">UNDONG</span> who are building India's first School Performance Ecosystem through sports, fitness, nutrition, and mindset development.
        </p>
      </div>

      {/* Hover Reveal Card Grid */}
      <motion.div
        className="founders-grid"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {FOUNDERS_DATA.map((founder) => (
          <motion.div
            key={founder.id}
            className={"founder-card founder-card-" + founder.id}
            variants={itemVariants}
            initial="initial"
            whileHover="hover"
            onClick={() => setSelectedFounder(founder)}
            style={{
              borderRadius: '24px',
              overflow: 'hidden',
              position: 'relative',
              background: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box'
            }}
          >
            {/* Top part: Image Section */}
            <div style={{
              height: '280px',
              width: '100%',
              position: 'relative',
              background: 'var(--slate-dark)',
              overflow: 'hidden'
            }}>
              <motion.img
                src={founder.image}
                alt={founder.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: founder.objectPosition || 'center'
                }}
                variants={{
                  initial: { scale: 1 },
                  hover: { scale: 1.05 }
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
              
              {/* Badge & Arrow positioned on top of the image */}
              <div style={{
                position: 'absolute',
                top: '16px',
                left: '16px',
                right: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 2
              }}>
                <div style={{
                  background: 'var(--dark)',
                  color: 'var(--white)',
                  fontSize: '9px',
                  fontWeight: 850,
                  padding: '3px 10px',
                  borderRadius: '50px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  fontFamily: 'var(--font-outfit)',
                  border: '1.5px solid var(--dark)'
                }}>
                  {founder.id === 1 ? 'Founder' : 'Co-Founder'}
                </div>

                <div className="click-arrow" style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'var(--white)',
                  border: '1px solid #eaeaea',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
                  color: 'var(--dark)'
                }}>
                  <ArrowUpRight size={16} strokeWidth={2.5} />
                </div>
              </div>
            </div>

            {/* Bottom part: Name & Role */}
            <div style={{
              padding: '20px 24px',
              textAlign: 'center',
              background: founder.cardBg,
              borderTop: 'none',
              flexGrow: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <h4 style={{
                fontFamily: 'var(--font-bebas)',
                fontSize: '32px',
                fontWeight: 800,
                margin: 0,
                lineHeight: '1.0',
                color: 'var(--dark)',
                textTransform: 'uppercase',
                wordWrap: 'break-word'
              }}>
                {founder.name}
              </h4>
              <span style={{
                fontFamily: 'var(--font-outfit)',
                fontSize: '12px',
                color: 'var(--dark)',
                fontWeight: 700,
                display: 'block',
                marginTop: '6px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                opacity: 0.8
              }}>
                {founder.role}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Fullscreen Bio Modal Overlay */}
      <AnimatePresence>
        {selectedFounder && (
          <motion.div
            className="bio-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFounder(null)}
          >
            <motion.div
              className="bio-modal-content"
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="bio-modal-close"
                onClick={() => setSelectedFounder(null)}
                aria-label="Close Bio Modal"
              >
                <X size={16} />
              </button>

              {/* Left Column: Image */}
              <div className="bio-modal-img-wrap">
                <img
                  src={selectedFounder.image}
                  alt={selectedFounder.name}
                  className="bio-modal-img"
                  style={{
                    objectPosition: selectedFounder.objectPosition || 'center'
                  }}
                />
              </div>

              {/* Right Column: Details */}
              <div className="bio-modal-body">
                <h3 className="bio-modal-name">{selectedFounder.name}</h3>
                <div className="bio-modal-role">{selectedFounder.role}</div>
                <p className="bio-modal-desc">{selectedFounder.bio}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
