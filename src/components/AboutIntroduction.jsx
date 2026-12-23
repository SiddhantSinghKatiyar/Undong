import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, CheckCircle2 } from 'lucide-react';
import CountUp from './CountUp';

export default function AboutIntroduction() {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const activeData = {
    title: "Standardizing Talent Identification",
    description: "A Talent Drop-off Chart showing the massive number of grassroots players vs. the small number who get identified due to lack of data.",
    color: "#5B4BFF", // var(--indigo)
    secondaryColor: "#C8F135", // var(--lime)
    stats: [
      { end: 90, suffix: "M+", label: "Engaging in sports annually", borderCol: "var(--lime)" },
      { end: 10, prefix: "< ", suffix: "%", label: "Access to data-driven coaching", borderCol: "var(--indigo)" }
    ],
    footerText: "Standardizing Talent Identification Across India."
  };

  return (
    <section className="section" id="intro" style={{ paddingTop: '50px', paddingBottom: '30px' }}>
      <style dangerouslySetInnerHTML={{
        __html: `
        .pillars-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-top: 28px;
        }
        .pillar-item {
          display: flex;
          gap: 16px;
          align-items: flex-start;
          transition: transform 0.2s ease;
        }
        .pillar-item:hover {
          transform: translateX(6px);
        }
        .pillar-icon-wrapper {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          border: 2px solid var(--dark);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 3px 3px 0 var(--dark);
          transition: transform 0.2s ease;
        }
        .pillar-item:hover .pillar-icon-wrapper {
          transform: scale(1.05) rotate(5deg);
        }
        .p-lime { background: var(--lime); color: var(--dark); }
        .p-purple { background: var(--purple); color: var(--dark); }
        .p-blue { background: var(--card-blue); color: var(--white); }
        .pillar-text h4 {
          font-family: var(--font-dm);
          font-weight: 700;
          font-size: 17px;
          margin: 0 0 4px 0;
          color: var(--dark);
        }
        .pillar-text p {
          font-family: var(--font-dm);
          font-size: 14px;
          line-height: 1.5;
          color: #555;
          margin: 0;
        }

        /* Dashboard Styles */
        .dashboard-card {
          background: var(--white);
          border: 1px solid #eaeaea;
          border-radius: var(--radius);
          padding: 32px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          display: flex;
          flex-direction: column;
          gap: 22px;
          position: relative;
          overflow: visible;
          transition: box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .dashboard-card:hover {
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
          transform: translateY(-2px);
        }
        .tabs-container {
          display: flex;
          gap: 8px;
          border-bottom: 1.5px solid #eaeaea;
          padding-bottom: 12px;
          position: relative;
        }
        .tab-btn {
          position: relative;
          padding: 8px 16px;
          font-family: var(--font-bebas);
          font-size: 16px;
          letter-spacing: 0.7px;
          background: none;
          border: none;
          cursor: pointer;
          color: #666;
          z-index: 1;
          transition: color 0.25s ease;
          outline: none;
        }
        .tab-btn.active {
          color: var(--dark);
        }
        .chart-wrapper {
          position: relative;
          width: 100%;
          height: 180px;
          margin-top: 8px;
          background: #fafafa;
          border: none;
          border-radius: 16px;
          padding: 8px;
          overflow: visible;
        }

        /* Grid segments under tooltip */
        .chart-grid-line {
          stroke: #eaeaea;
          stroke-width: 1;
        }

        /* Stats Layout */
        .dashboard-stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .stat-item {
          padding-left: 12px;
          border-left: 4px solid var(--dark);
          transition: transform 0.2s ease;
        }
        .stat-item:hover {
          transform: translateX(4px);
        }

        @media (max-width: 500px) {
          .dashboard-card {
            padding: 20px;
          }
          .tabs-container {
            gap: 4px;
          }
          .tab-btn {
            padding: 6px 10px;
            font-size: 14px;
          }
          .dashboard-stats-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }
      `}} />

      <div className="about-intro-grid">
        {/* Left Column with expanded content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0, x: -30 },
            visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
          }}
        >
          <div className="section-label" style={{ margin: '0 0 8px 0' }}>
            <Globe size={14} />
            About Us
          </div>
          <h1 style={{
            fontFamily: 'var(--font-bebas)',
            fontSize: 'clamp(44px, 5vw, 64px)',
            lineHeight: '0.95',
            marginBottom: '16px',
            textTransform: 'uppercase',
            color: 'var(--dark)'
          }}>
            Building the Future of <br />
            <span style={{ color: 'var(--indigo)', position: 'relative' }}>
              School Performance
              <span style={{
                position: 'absolute',
                bottom: '-2px',
                left: 0,
                width: '100%',
                height: '4px',
                background: 'var(--lime)',
                zIndex: -1
              }}></span>
            </span>
          </h1>

          <div style={{
            fontSize: '16px',
            lineHeight: '1.7',
            color: '#333',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            marginTop: '24px'
          }}>
            <p style={{ fontWeight: 600, fontSize: '18px', color: '#111', lineHeight: '1.6' }}>
              <span className="undong-brand">UNDONG</span> is redefining how schools nurture potential. We are building India’s first School Performance Ecosystem that seamlessly integrates Sports, Fitness, Nutrition, and Mindset Training into everyday education. At <span className="undong-brand">UNDONG</span>, we believe movement is not an extracurricular activity. it is a powerful way of learning. Our programs are designed to help students grow stronger, sharper, and more confident, both inside and outside the classroom.
            </p>
          </div>
        </motion.div>

        {/* Right Column: Premium Interactive Graph Card */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0, x: 30 },
            visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.1 } }
          }}
        >
          <div className="dashboard-card">

            {/* Header */}
            <div>
              <h3 style={{
                fontFamily: 'var(--font-bebas)',
                fontSize: '26px',
                letterSpacing: '0.5px',
                margin: '0 0 6px 0',
                color: 'var(--dark)'
              }}>
                {activeData.title}
              </h3>
              <p style={{ fontSize: '13px', color: '#666', margin: 0, lineHeight: '1.4' }}>
                {activeData.description}
              </p>
            </div>

            {/* SVG Graph Container: Talent Funnel */}
            <div className="chart-wrapper" style={{ height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fafafa', position: 'relative' }}>
              {/* Tooltip Overlay */}
              <AnimatePresence>
                {hoveredPoint && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '12px',
                      transform: 'translateX(-50%)',
                      background: 'var(--dark)',
                      color: 'var(--white)',
                      padding: '10px 14px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '700',
                      boxShadow: `4px 4px 0 var(--slate-dark)`,
                      border: '1.5px solid var(--slate-dark)',
                      zIndex: 10,
                      pointerEvents: 'none',
                      fontFamily: 'var(--font-outfit)',
                      textAlign: 'center',
                      width: '85%',
                      maxWidth: '300px'
                    }}
                  >
                    <div style={{ color: hoveredPoint.color, fontSize: '10.5px', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 800, letterSpacing: '1px' }}>
                      {hoveredPoint.label}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--white)', lineHeight: '1.4', fontWeight: '500' }}>
                      {hoveredPoint.display}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Funnel Graph Graphic */}
              <svg
                viewBox="0 0 400 200"
                width="100%"
                height="100%"
                style={{ overflow: 'visible' }}
              >
                {/* Horizontal baseline grids */}
                <line x1="40" y1="170" x2="360" y2="170" stroke="#eaeaea" strokeWidth="1.5" />
                <line x1="40" y1="120" x2="360" y2="120" stroke="#f3f3f3" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="40" y1="70" x2="360" y2="70" stroke="#f3f3f3" strokeWidth="1" strokeDasharray="4 4" />

                {/* Connecting Trend Line representing dropoff */}
                <path 
                  d="M 92.5,45 C 140,80 160,110 200.5,130 C 240,150 260,155 307.5,158" 
                  fill="none" 
                  stroke="#5B4BFF" 
                  strokeWidth="2.5" 
                  strokeDasharray="5 5" 
                  opacity="0.4"
                />

                {/* Column 1: Grassroots Engaging in Sports */}
                <g
                  onMouseEnter={() => setHoveredPoint({
                    label: "Grassroots Players (90M+)",
                    display: "90M+ young Indians engaging in sports annually who lack structured tracking.",
                    color: "#5B4BFF"
                  })}
                  onMouseLeave={() => setHoveredPoint(null)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x="70"
                    y="45"
                    width="45"
                    height="125"
                    rx="8"
                    fill="#5B4BFF"
                    opacity={hoveredPoint?.label.includes("Grassroots") ? 1 : 0.8}
                    style={{ transition: 'all 0.3s ease' }}
                  />
                  <text x="92.5" y="32" textAnchor="middle" fill="var(--dark)" fontWeight="800" fontSize="12" fontFamily="var(--font-outfit)" style={{ pointerEvents: 'none' }}>
                    90M+
                  </text>
                  <text x="92.5" y="185" textAnchor="middle" fill="#666" fontWeight="600" fontSize="10.5" fontFamily="var(--font-outfit)" style={{ pointerEvents: 'none' }}>
                    Grassroots
                  </text>
                </g>

                {/* Column 2: Access to Coaching */}
                <g
                  onMouseEnter={() => setHoveredPoint({
                    label: "Certified Coaching (<10%)",
                    display: "Aspiring athletes having access to certified data-driven coaching.",
                    color: "#B8A4FF"
                  })}
                  onMouseLeave={() => setHoveredPoint(null)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x="178"
                    y="130"
                    width="45"
                    height="40"
                    rx="8"
                    fill="#B8A4FF"
                    opacity={hoveredPoint?.label.includes("Certified") ? 1 : 0.8}
                    style={{ transition: 'all 0.3s ease' }}
                  />
                  <text x="200.5" y="118" textAnchor="middle" fill="var(--dark)" fontWeight="800" fontSize="12" fontFamily="var(--font-outfit)" style={{ pointerEvents: 'none' }}>
                    &lt; 10%
                  </text>
                  <text x="200.5" y="185" textAnchor="middle" fill="#666" fontWeight="600" fontSize="10.5" fontFamily="var(--font-outfit)" style={{ pointerEvents: 'none' }}>
                    Coached
                  </text>
                </g>

                {/* Column 3: Identified Talent */}
                <g
                  onMouseEnter={() => setHoveredPoint({
                    label: "Talent Discovery Pathway",
                    display: "The small number of grassroots players who get scouted or identified due to data visibility.",
                    color: "#C8F135"
                  })}
                  onMouseLeave={() => setHoveredPoint(null)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x="285"
                    y="158"
                    width="45"
                    height="12"
                    rx="4"
                    fill="#C8F135"
                    opacity={hoveredPoint?.label.includes("Discovery") ? 1 : 0.8}
                    style={{ transition: 'all 0.3s ease' }}
                  />
                  <text x="307.5" y="148" textAnchor="middle" fill="var(--dark)" fontWeight="800" fontSize="12" fontFamily="var(--font-outfit)" style={{ pointerEvents: 'none' }}>
                    Seen
                  </text>
                  <text x="307.5" y="185" textAnchor="middle" fill="#666" fontWeight="600" fontSize="10.5" fontFamily="var(--font-outfit)" style={{ pointerEvents: 'none' }}>
                    Identified
                  </text>
                </g>
              </svg>
            </div>

            {/* Changing stats below graph */}
            <div className="dashboard-stats-grid">
              {activeData.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="stat-item"
                  style={{ borderLeftColor: stat.borderCol }}
                >
                  <div style={{
                    fontSize: '32px',
                    fontFamily: 'var(--font-bebas)',
                    color: 'var(--dark)',
                    lineHeight: '1'
                  }}>
                    {stat.prefix}
                    <CountUp end={stat.end} suffix={stat.suffix} />
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: '#666', marginTop: '4px' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom micro note */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: '#fcfcfc',
              border: '1.5px dashed #d1d5db',
              borderRadius: '8px',
              padding: '12px',
              fontSize: '12px',
              color: '#555',
              marginTop: '4px'
            }}>
              <CheckCircle2 size={16} color="#5B4BFF" style={{ flexShrink: 0 }} />
              <span>{activeData.footerText}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
