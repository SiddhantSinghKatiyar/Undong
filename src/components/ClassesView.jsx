import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, School, Trophy, Heart, Zap } from 'lucide-react';

const PILLARS_DATA = [
  {
    id: 1,
    name: "Performance Tracking",
    color: "lime",
    colorHex: "#C8F135",
    description: "Real-time physical test tracking and physical progression insights.",
    detailedDesc: "Empowers student-athletes and coaches with state-of-the-art tracking software to monitor physical progression, recovery metrics, speed, strength, and sport-specific KPIs.",
    features: [
      "Real-time physical test tracking",
      "Custom dashboards for coaches & parents",
      "Physical progression insights",
      "Advanced speed & strength KPIs",
      "Automated term-wise reports"
    ],
    benefits: [
      "Clear visibility into athletic growth",
      "Data-backed training adjustments",
      "Increased player motivation and accountability"
    ],
    statValue: "45%",
    statLabel: "Improvement in motor skills tracking accuracy"
  },
  {
    id: 2,
    name: "School Sports Ecosystem",
    color: "blue",
    colorHex: "#5B4BFF",
    description: "End-to-end solutions for schools, programs, events & more.",
    detailedDesc: "Seamlessly integrates sports development with school physical education systems, enabling school coaches with technology, structured syllabi, and inter-school tournament support.",
    features: [
      "Curriculum design & PE support",
      "Coach education & certification",
      "Inter-school championship organization",
      "Infrastructure safety audits",
      "Digital management software"
    ],
    benefits: [
      "Standardized school sports quality",
      "Empowered PE teachers and coaches",
      "Increased student sports participation"
    ],
    statValue: "150+",
    statLabel: "Partner schools actively onboarded"
  },
  {
    id: 3,
    name: "Elite Athlete Pathway",
    color: "purple",
    colorHex: "#B8A4FF",
    description: "Specialized pathway for high-potential athletes to reach elite level.",
    detailedDesc: "Connects high-performing student-athletes with elite pathways including talent identification camps, professional academy trials, and direct scouting networks.",
    features: [
      "Talent identification camps",
      "Professional academy trials & tie-ups",
      "National and state-level scout access",
      "Mentorship by former pro players",
      "Scholarship guidance & placement"
    ],
    benefits: [
      "Direct routes to professional sports clubs",
      "Financial support pathways for top talent",
      "Professional scouting and agency exposure"
    ],
    statValue: "25+",
    statLabel: "Athletes scouted into national academies"
  },
  {
    id: 4,
    name: "Holistic Athlete Wellness",
    color: "pink",
    colorHex: "#FF70A6",
    description: "Physical, mental and nutritional care for complete well-being.",
    detailedDesc: "Focuses on comprehensive well-being, featuring sports nutrition plans, sleep hygiene education, performance psychology, and injury prevention workshops.",
    features: [
      "Sports nutrition & diet plans",
      "Mental conditioning & psychology",
      "Injury screening & load management",
      "Sleep and hydration tracking",
      "Physio & recovery expert workshops"
    ],
    benefits: [
      "Reduced sports injury rates",
      "Enhanced mental resilience under pressure",
      "Balanced and healthy long-term growth"
    ],
    statValue: "30%",
    statLabel: "Reduction in preventable sports injuries"
  },
  {
    id: 5,
    name: "Athlete Development",
    color: "lavender",
    colorHex: "#D8B4FE",
    description: "Structured programs for skill, strength and mindset growth.",
    detailedDesc: "Provides structured speed, strength, agility, and motor skill progression curriculums to unlock peak physical capabilities safely and progressively.",
    features: [
      "Age-appropriate strength & conditioning",
      "Fundamental movement skills progression",
      "SAQ (Speed, Agility, Quickness) training",
      "Posture & running technique optimization",
      "Safe progressive load management"
    ],
    benefits: [
      "Improved core athletic capabilities",
      "Reduced compensation pattern injuries",
      "Solid athletic foundation for multi-sport success"
    ],
    statValue: "4.8x",
    statLabel: "Increase in overall athletic endurance metrics"
  }
];

const getPillarIcon = (id) => {
  switch (id) {
    case 1: return LineChart;
    case 2: return School;
    case 3: return Trophy;
    case 4: return Heart;
    case 5: return Zap;
    default: return Zap;
  }
};

export default function ClassesView() {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="section" id="classes" style={{ 
      paddingTop: '40px', 
      paddingBottom: '50px', 
      background: '#FAF9F6', // Light off-white background matching the image
      minHeight: 'auto', 
      overflow: 'hidden' 
    }}>
      {/* Header section matching the introduction page styling */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '35px' }}
      >
        <h2 style={{
          fontFamily: 'var(--font-bebas)',
          fontSize: 'clamp(40px, 5vw, 56px)',
          lineHeight: '0.95',
          textTransform: 'uppercase',
          color: 'var(--dark)',
          margin: '0 0 8px 0',
          letterSpacing: '0.5px'
        }}>
          Why <span style={{ color: 'var(--indigo)', position: 'relative', display: 'inline-block' }}>
            Choose
            <span style={{
              position: 'absolute',
              bottom: '2px',
              left: 0,
              width: '100%',
              height: '4px',
              background: 'var(--lime)',
              zIndex: -1
            }}></span>
          </span> UNDONG?
        </h2>
        <p style={{
          fontFamily: 'var(--font-dm)',
          fontSize: '15.5px',
          color: '#475569',
          margin: 0
        }}>
          Here's why schools, coaches, and athletes choose UNDONG:
        </p>
      </motion.div>

      {windowWidth < 1024 ? (
        /* Mobile & Tablet Layout: Grid or Stacked cards */
        <div style={
          windowWidth <= 768 ? {
            display: 'flex',
            flexDirection: 'column',
            gap: '32px',
            maxWidth: '480px',
            margin: '0 auto',
            padding: '0 16px'
          } : {
            display: 'grid',
            gridTemplateColumns: windowWidth >= 640 ? 'repeat(2, 1fr)' : '1fr',
            gap: '32px',
            maxWidth: windowWidth >= 640 ? '800px' : '480px',
            margin: '0 auto',
            padding: '0 16px'
          }
        }>
          {PILLARS_DATA.map((pillar, idx) => {
            const IconComponent = getPillarIcon(pillar.id);
            // Rotations for natural pinned look
            const rotations = ['-2deg', '1.5deg', '-1deg', '2deg', '-1.5deg'];
            const rotateVal = rotations[idx % rotations.length];
            
            // Pillar theme details with dark colored borders
            const themes = {
              1: { pin: '#E4C326', bg: '#FFFDEB', icon: '#E4C326', border: '#C49F00', borderColor: 'rgba(196, 159, 0, 0.25)' }, // Yellow
              2: { pin: '#EC407A', bg: '#FFF0F5', icon: '#EC407A', border: '#C2185B', borderColor: 'rgba(194, 24, 91, 0.25)' }, // Pink (School Sports)
              3: { pin: '#1E88E5', bg: '#F0F6FF', icon: '#1E88E5', border: '#0D47A1', borderColor: 'rgba(13, 71, 161, 0.25)' }, // Blue (Elite Pathway)
              4: { pin: '#66BB6A', bg: '#F2FAF2', icon: '#66BB6A', border: '#2E7D32', borderColor: 'rgba(46, 125, 50, 0.25)' }, // Green (Wellness)
              5: { pin: '#7E57C2', bg: '#F6F3FF', icon: '#7E57C2', border: '#4A148C', borderColor: 'rgba(74, 20, 140, 0.25)' }  // Purple (Athlete Dev)
            };
            const theme = themes[pillar.id] || { pin: '#999', bg: '#fff', icon: '#999', border: '#475569', borderColor: 'rgba(71, 85, 105, 0.25)' };

            // Render customized headings according to numbering in image
            const imageTitles = {
              1: "1. Performance Tracking",
              2: "3. School Sports Ecosystem",
              3: "5. Elite Athlete Pathway",
              4: "4. Holistic Athlete Wellness",
              5: "2. Athlete Development"
            };
            const displayTitle = imageTitles[pillar.id];
            
            const imageDescriptions = {
              1: "Real-time data, insightful analytics, and smart reports to track progress and maximize potential.",
              2: "Streamlined management for schools, teams, and coaches—everything in one integrated platform.",
              3: "Structured pathways and exposure opportunities to help athletes reach the highest levels.",
              4: "We support not just performance, but also mental well-being, recovery, and overall health.",
              5: "Personalized training plans, skill assessments, and expert guidance to help athletes grow every day."
            };
            const displayDesc = imageDescriptions[pillar.id];

            const mobileOrder = {
              1: 1, // 1. Performance Tracking
              5: 2, // 2. Athlete Development
              2: 3, // 3. School Sports Ecosystem
              4: 4, // 4. Holistic Athlete Wellness
              3: 5  // 5. Elite Athlete Pathway
            };

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: windowWidth <= 768 ? (mobileOrder[pillar.id] - 1) * 0.1 : idx * 0.1 }}
                style={{
                  background: 'var(--white)',
                  borderRadius: '24px',
                  border: 'none',
                  padding: '6px', // Padding inside outer white card
                  boxSizing: 'border-box',
                  position: 'relative',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
                  transform: `rotate(${rotateVal})`,
                  transformOrigin: 'center',
                  order: windowWidth <= 768 ? mobileOrder[pillar.id] : undefined
                }}
              >
                {/* 3D Magnet Pin */}
                <div style={{
                  position: 'absolute',
                  top: '-16px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: theme.pin,
                  border: `2.5px solid ${theme.border}`,
                  boxShadow: 'inset -3px -3px 6px rgba(0,0,0,0.3), 2px 4px 6px rgba(0,0,0,0.15)',
                  zIndex: 10
                }} />

                {/* Inner Card Box */}
                <div style={{
                  background: theme.bg,
                  borderRadius: '16px',
                  padding: '20px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{ color: theme.icon, flexShrink: 0 }}>
                      <IconComponent size={28} />
                    </div>
                  </div>
                  <h4 style={{
                    fontFamily: 'var(--font-dm)',
                    fontWeight: 800,
                    fontSize: '16px',
                    color: 'var(--dark)',
                    margin: '4px 0 0 0',
                    lineHeight: '1.2'
                  }}>
                    {displayTitle}
                  </h4>
                  <p style={{
                    fontFamily: 'var(--font-dm)',
                    fontSize: '12.5px',
                    lineHeight: '1.45',
                    color: '#475569',
                    margin: 0
                  }}>
                    {displayDesc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* Desktop Layout: Compact staggered curve path layout fitting in single viewport */
        <div style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1040px',
          height: '450px', // Compressed height so everything fits in one screen
          margin: '0 auto'
        }}>
          {/* SVG dashed path connections */}
          <svg style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            left: 0,
            top: 0,
            pointerEvents: 'none',
            zIndex: 1
          }} viewBox="0 0 1000 450" preserveAspectRatio="none">
            {/* Curve 1: Connecting Card 1 (Yellow) -> Card 3 (Pink) -> Card 4 (Green) */}
            <path 
              d="M 155,10 Q 300,50 500,140 Q 330,200 175,260" 
              fill="none" 
              stroke="#D1D5DB" 
              strokeWidth="2.5" 
              strokeDasharray="6 6"
            />
            {/* Curve 2: Connecting Card 2 (Purple) -> Card 3 (Pink) -> Card 5 (Blue) */}
            <path 
              d="M 845,30 Q 700,70 500,140 Q 670,210 825,280" 
              fill="none" 
              stroke="#D1D5DB" 
              strokeWidth="2.5" 
              strokeDasharray="6 6"
            />
          </svg>

          {/* Orbiting Pinned Cards */}
          {PILLARS_DATA.map((pillar, idx) => {
            const IconComponent = getPillarIcon(pillar.id);
            
            // Pillar theme details
            const themes = {
              1: { pin: '#E4C326', bg: '#FFFDEB', icon: '#E4C326', border: '#C49F00', borderColor: 'rgba(196, 159, 0, 0.25)' }, // Yellow (Card 1)
              2: { pin: '#EC407A', bg: '#FFF0F5', icon: '#EC407A', border: '#C2185B', borderColor: 'rgba(194, 24, 91, 0.25)' }, // Pink (Card 3)
              3: { pin: '#1E88E5', bg: '#F0F6FF', icon: '#1E88E5', border: '#0D47A1', borderColor: 'rgba(13, 71, 161, 0.25)' }, // Blue (Card 5)
              4: { pin: '#66BB6A', bg: '#F2FAF2', icon: '#66BB6A', border: '#2E7D32', borderColor: 'rgba(46, 125, 50, 0.25)' }, // Green (Card 4)
              5: { pin: '#7E57C2', bg: '#F6F3FF', icon: '#7E57C2', border: '#4A148C', borderColor: 'rgba(74, 20, 140, 0.25)' }  // Purple (Card 2)
            };
            const theme = themes[pillar.id] || { pin: '#999', bg: '#fff', icon: '#999', border: '#475569', borderColor: 'rgba(71, 85, 105, 0.25)' };

            // Mapped positions from coordinates system (width: 270px)
            const positions = {
              1: { left: '2%', top: '10px' },
              2: { left: 'calc(50% - 135px)', top: '140px' }, // Card 3 mathematically centered!
              3: { right: '4%', top: '280px' },
              4: { left: '4%', top: '260px' },
              5: { right: '2%', top: '30px' }
            };
            const pos = positions[pillar.id];

            // Rotations matching sticky notes
            const rotations = {
              1: '-3deg',
              2: '-1.5deg',
              3: '-2deg',
              4: '3deg',
              5: '2.5deg'
            };
            const rotateVal = rotations[pillar.id];

            // Render customized headings according to numbering in image
            const imageTitles = {
              1: "1. Performance Tracking",
              2: "3. School Sports Ecosystem",
              3: "5. Elite Athlete Pathway",
              4: "4. Holistic Athlete Wellness",
              5: "2. Athlete Development"
            };
            const displayTitle = imageTitles[pillar.id];
            
            const imageDescriptions = {
              1: "Real-time data, insightful analytics, and smart reports to track progress and maximize potential.",
              2: "Streamlined management for schools, teams, and coaches—everything in one integrated platform.",
              3: "Structured pathways and exposure opportunities to help athletes reach the highest levels.",
              4: "We support not just performance, but also mental well-being, recovery, and overall health.",
              5: "Personalized training plans, skill assessments, and expert guidance to help athletes grow every day."
            };
            const displayDesc = imageDescriptions[pillar.id];

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                whileHover={{ scale: 1.03, rotate: '0deg', zIndex: 10 }}
                style={{
                  background: 'var(--white)',
                  borderRadius: '24px',
                  border: 'none',
                  padding: '6px',
                  boxSizing: 'border-box',
                  width: '270px',
                  position: 'absolute',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.06)',
                  transform: `rotate(${rotateVal})`,
                  transformOrigin: 'center',
                  zIndex: 2,
                  ...pos
                }}
              >
                {/* 3D Magnet Pin */}
                <div style={{
                  position: 'absolute',
                  top: '-16px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: theme.pin,
                  border: `2.5px solid ${theme.border}`, // Border is the dark shade of the color theme
                  boxShadow: 'inset -3px -3px 6px rgba(0,0,0,0.3), 2px 4px 6px rgba(0,0,0,0.15)',
                  zIndex: 10
                }} />

                {/* Inner Card Box */}
                <div style={{
                  background: theme.bg,
                  borderRadius: '16px',
                  padding: '20px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  height: '100%',
                  boxSizing: 'border-box'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{ color: theme.icon, flexShrink: 0 }}>
                      <IconComponent size={28} />
                    </div>
                  </div>
                  <h4 style={{
                    fontFamily: 'var(--font-dm)',
                    fontWeight: 800,
                    fontSize: '15px',
                    color: 'var(--dark)',
                    margin: '4px 0 0 0',
                    lineHeight: '1.2'
                  }}>
                    {displayTitle}
                  </h4>
                  <p style={{
                    fontFamily: 'var(--font-dm)',
                    fontSize: '12px',
                    lineHeight: '1.5',
                    color: '#475569',
                    margin: 0
                  }}>
                    {displayDesc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
