import { useState, useRef, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TwitterIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import logoImg from '../assets/logo.png';

export default function Header({ activeView, activeAboutSection, handleViewChange, mobileMenuOpen, setMobileMenuOpen, scrolled, isMobile, classesInView }) {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [, setFocusedIndex] = useState(-1);

  const aboutMenuRef = useRef(null);
  const triggerRef = useRef(null);
  const itemRefs = useRef([]);

  const aboutMenuItems = [
    { id: 'intro', label: 'Introduction' },
    { id: 'direction', label: 'Vision & Mission' },
    { id: 'blogs', label: 'Blogs & Gallery' }
  ];

  const handleKeyDown = (e) => {
    if (!aboutOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setAboutOpen(true);
        setTimeout(() => {
          setFocusedIndex(0);
          if (itemRefs.current[0]) {
            itemRefs.current[0].focus();
          }
        }, 50);
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setFocusedIndex((prevIndex) => {
          const nextIndex = (prevIndex + 1) % aboutMenuItems.length;
          if (itemRefs.current[nextIndex]) {
            itemRefs.current[nextIndex].focus();
          }
          return nextIndex;
        });
        break;
      case 'ArrowUp':
        e.preventDefault();
        setFocusedIndex((prevIndex) => {
          const nextIndex = (prevIndex - 1 + aboutMenuItems.length) % aboutMenuItems.length;
          if (itemRefs.current[nextIndex]) {
            itemRefs.current[nextIndex].focus();
          }
          return nextIndex;
        });
        break;
      case 'Escape':
        e.preventDefault();
        setAboutOpen(false);
        if (triggerRef.current) {
          triggerRef.current.focus();
        }
        break;
      default:
        break;
    }
  };

  const handleBlur = (e) => {
    if (aboutMenuRef.current && !aboutMenuRef.current.contains(e.relatedTarget)) {
      setAboutOpen(false);
    }
  };

  const [prevAboutOpen, setPrevAboutOpen] = useState(aboutOpen);
  if (aboutOpen !== prevAboutOpen) {
    setPrevAboutOpen(aboutOpen);
    if (!aboutOpen) {
      setFocusedIndex(-1);
    }
  }

  const [prevMobileMenuOpen, setPrevMobileMenuOpen] = useState(mobileMenuOpen);
  if (mobileMenuOpen !== prevMobileMenuOpen) {
    setPrevMobileMenuOpen(mobileMenuOpen);
    if (!mobileMenuOpen) {
      setMobileAboutOpen(false);
    }
  }

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (aboutMenuRef.current && !aboutMenuRef.current.contains(event.target)) {
        setAboutOpen(false);
      }
    };
    if (aboutOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [aboutOpen]);

  return (
    <>
      <nav style={{
        position: activeView === 'home' ? 'fixed' : 'sticky',
        width: '100%',
        left: 0,
        top: 0,
        boxShadow: scrolled ? (activeView === 'home' ? '0 10px 30px rgba(0,0,0,0.5)' : '0 10px 30px rgba(0,0,0,0.06)') : 'none',
        background: scrolled
          ? (activeView === 'home' ? 'rgba(6, 2, 15, 0.85)' : 'rgba(255, 255, 255, 0.75)')
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        borderBottom: scrolled
          ? (activeView === 'home' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.04)')
          : '1px solid rgba(0, 0, 0, 0)'
      }} className={activeView === 'home' ? 'nav-home' : ''}>
        <a
          className="logo"
          href="#"
          onClick={(e) => { e.preventDefault(); handleViewChange('home'); }}
          data-hover="pointer"
          style={{ color: activeView === 'home' ? '#ffffff' : 'var(--dark)' }}
        >
          <img
            src={logoImg}
            alt="UNDONG Logo"
            style={{
              height: '24px',
              width: 'auto',
              objectFit: 'contain',
              filter: 'none',
              transition: 'filter 0.3s ease',
              transform: 'translateY(-3.5px)'
            }}
          />
          <span className="undong-brand">UNDONG</span>
        </a>

        <ul className="nav-links" style={{ position: 'relative' }}>
          {/* Why Choose Us */}
          <li style={{ position: 'relative' }}>
            <a
              href="#classes"
              className={(activeView === 'classes' || (isMobile && classesInView)) ? 'active' : ''}
              onClick={(e) => { e.preventDefault(); handleViewChange('classes'); }}
              style={{
                position: 'relative',
                zIndex: 2,
                padding: '8px 4px',
                color: activeView === 'home'
                  ? ((activeView === 'classes' || (isMobile && classesInView)) ? '#ffffff' : 'rgba(255, 255, 255, 0.7)')
                  : ((activeView === 'classes' || (isMobile && classesInView)) ? 'var(--dark)' : 'rgba(17, 17, 17, 0.75)')
              }}
              data-hover="pointer"
            >
              Why Choose Us
              {(activeView === 'classes' || (isMobile && classesInView)) && (
                <motion.span
                  layoutId="nav-active-line"
                  style={{
                    position: 'absolute',
                    bottom: '-4px',
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: 'var(--lime)',
                    borderRadius: '100px',
                    zIndex: -1
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          </li>

          {/* About Us Dropdown */}
          <li
            ref={aboutMenuRef}
            className="nav-item-dropdown"
            style={{ position: 'relative' }}
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
          >
            <button
              ref={triggerRef}
              id="about-us-btn"
              type="button"
              className={`nav-link-button ${activeView === 'about' && activeAboutSection !== 'leadership' ? 'active' : ''}`}
              aria-haspopup="menu"
              aria-expanded={aboutOpen}
              aria-controls="about-dropdown-menu"
              onClick={(e) => { e.preventDefault(); setAboutOpen((prev) => !prev); }}
              style={{
                position: 'relative',
                zIndex: 2,
                padding: '8px 4px',
                background: 'transparent',
                border: 'none',
                color: activeView === 'home' ? (activeView === 'about' && activeAboutSection !== 'leadership' ? '#ffffff' : 'rgba(255, 255, 255, 0.7)') : (activeView === 'about' && activeAboutSection !== 'leadership' ? 'var(--dark)' : 'rgba(17, 17, 17, 0.75)'),
                cursor: 'pointer',
                fontSize: '15px',
                fontWeight: 500,
                opacity: 0.9
              }}
            >
              About Us <span aria-hidden="true" className="dropdown-caret">▾</span>
              {activeView === 'about' && activeAboutSection !== 'leadership' && (
                <motion.span
                  layoutId="nav-active-line"
                  style={{
                    position: 'absolute',
                    bottom: '-4px',
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: 'var(--lime)',
                    borderRadius: '100px',
                    zIndex: -1
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            <AnimatePresence>
              {aboutOpen && (
                <motion.ul
                  id="about-dropdown-menu"
                  className="nav-dropdown"
                  role="menu"
                  aria-labelledby="about-us-btn"
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                >
                  {aboutMenuItems.map((item, index) => (
                    <li key={item.id} role="none">
                      <button
                        ref={(el) => (itemRefs.current[index] = el)}
                        type="button"
                        className="nav-dropdown-item"
                        role="menuitem"
                        onFocus={() => setFocusedIndex(index)}
                        onClick={(e) => {
                          e.preventDefault();
                          handleViewChange('about', item.id);
                          setAboutOpen(false);
                        }}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </li>

          {/* Our Founders */}
          <li style={{ position: 'relative' }}>
            <a
              href="#leadership"
              className={activeView === 'about' && activeAboutSection === 'leadership' ? 'active' : ''}
              onClick={(e) => { e.preventDefault(); handleViewChange('about', 'leadership'); }}
              style={{
                position: 'relative',
                zIndex: 2,
                padding: '8px 4px',
                color: activeView === 'home'
                  ? (activeView === 'about' && activeAboutSection === 'leadership' ? '#ffffff' : 'rgba(255, 255, 255, 0.7)')
                  : (activeView === 'about' && activeAboutSection === 'leadership' ? 'var(--dark)' : 'rgba(17, 17, 17, 0.75)')
              }}
              data-hover="pointer"
            >
              Our Founders
              {activeView === 'about' && activeAboutSection === 'leadership' && (
                <motion.span
                  layoutId="nav-active-line"
                  style={{
                    position: 'absolute',
                    bottom: '-4px',
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: 'var(--lime)',
                    borderRadius: '100px',
                    zIndex: -1
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          </li>
        </ul>

        {/* Right Actions (CTA & Mobile menu triggers) */}
        <div className="nav-actions-desktop">
          <div className="nav-btn-join-desktop-wrap">
            <a
              href="#join"
              className={`nav-btn-join ${activeView === 'join' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleViewChange('join'); }}
              data-hover="pointer"
            >
              Join Undong
            </a>
          </div>

          <button className="hamburger-btn" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={24} color={activeView === 'home' ? '#ffffff' : '#111111'} />
          </button>
        </div>
      </nav>

      {/* MOBILE DRAWER NAVIGATION */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="mobile-nav-overlay"
              onClick={() => setMobileMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="mobile-nav-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <a
                    className="logo"
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      handleViewChange('home');
                      setMobileMenuOpen(false);
                    }}
                    style={{ textDecoration: 'none', color: 'var(--dark)' }}
                  >
                    <img
                      src={logoImg}
                      alt="UNDONG Logo"
                      style={{
                        height: '24px',
                        width: 'auto',
                        objectFit: 'contain',
                        transform: 'translateY(-3.5px)'
                      }}
                    />
                    <span className="undong-brand">UNDONG</span>
                  </a>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => setMobileMenuOpen(false)}>
                    <X size={24} color="#111111" />
                  </button>
                </div>
                <ul className="mobile-nav-links">
                  {/* About Us Dropdown */}
                  <li>
                    <button
                      type="button"
                      className="mobile-about-toggle"
                      aria-haspopup="menu"
                      aria-expanded={mobileAboutOpen}
                      aria-controls="mobile-about-menu"
                      onClick={() => setMobileAboutOpen((prev) => !prev)}
                    >
                      ABOUT US <span aria-hidden="true">▾</span>
                    </button>
                    <AnimatePresence>
                      {mobileAboutOpen && (
                        <motion.ul
                          id="mobile-about-menu"
                          className="mobile-nav-dropdown"
                          role="menu"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {aboutMenuItems.map((item) => (
                            <li key={item.id}>
                              <button
                                type="button"
                                className="mobile-nav-dropdown-item"
                                role="menuitem"
                                onClick={() => {
                                  handleViewChange('about', item.id);
                                  setMobileMenuOpen(false);
                                  setMobileAboutOpen(false);
                                }}
                              >
                                {item.label}
                              </button>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>

                  {/* Our Founders */}
                  <li>
                    <a
                      href="#founders"
                      className={activeView === 'about' && activeAboutSection === 'leadership' ? 'active' : ''}
                      onClick={(e) => {
                        e.preventDefault();
                        setMobileMenuOpen(false);
                        handleViewChange('about', 'leadership');
                      }}
                    >
                      Our Founders
                    </a>
                  </li>

                  {/* Join Today */}
                  <li>
                    <a
                      href="#join"
                      className={activeView === 'join' ? 'active' : ''}
                      onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); handleViewChange('join'); }}
                    >
                      Join Undong
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mobile-nav-footer">
                <button
                  className="btn-join"
                  style={{ display: 'block', width: '100%' }}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleViewChange('join');
                  }}
                >
                  Join Undong
                </button>
                <div className="mobile-socials">
                  <a className="social-btn" href="https://x.com/undongofficial" target="_blank" rel="noopener noreferrer"><TwitterIcon size={16} /></a>
                  <a className="social-btn" href="https://www.linkedin.com/company/undongofficial/" target="_blank" rel="noopener noreferrer"><LinkedinIcon size={16} /></a>
                  <a className="social-btn" href="https://www.instagram.com/undongofficial" target="_blank" rel="noopener noreferrer"><InstagramIcon size={16} /></a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
