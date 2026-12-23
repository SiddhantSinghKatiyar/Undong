import { Mail, Phone } from 'lucide-react';
import { TwitterIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import logoImg from '../assets/logo.png';
import gplayImg from '../assets/gplay.png';
import aplayImg from '../assets/aplay.png';

import phone1m1 from '../assets/phone1m1.png';
import phone2m2 from '../assets/phone2m2.png';

export default function Footer({ handleViewChange, showToast }) {
  return (
    <>
      {/* APP DOWNLOAD BANNER (MATCHING IMAGE 2 EXACTLY) */}
      <div className="new-app-download-section">
        {/* Background Decorative Triangles */}
        <div className="triangle-top-left"></div>
        <div className="triangle-bottom-right"></div>


        <div className="new-app-download-container">
          {/* Left Column: Copywriting & Badges */}
          <div className="new-app-download-content">
            <div className="new-app-download-header">
              <span className="download-text-outline">DOWNLOAD</span>
              <span className="download-text-solid">UNDONG APP</span>
            </div>

            <h2 className="new-app-heading">
              BUILDING <span className="brand-purple-text">CHAMPIONS</span>
              <br />
              CHANGING <span className="brand-pink-text">FUTURES</span>
            </h2>

            <p className="new-app-subheading">
              One platform. Every athlete. Unlimited potential.
            </p>

            <div className="new-app-badges">
              <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer" className="new-app-badge-link" data-hover="pointer">
                <img src={gplayImg} alt="Get it on Google Play" />
              </a>
              <a href="https://www.apple.com/app-store" target="_blank" rel="noopener noreferrer" className="new-app-badge-link" data-hover="pointer">
                <img src={aplayImg} alt="Download on the App Store" />
              </a>
            </div>
          </div>

          {/* Right Column: Double Phone Mockups inside Dotted Circle */}
          <div className="new-app-download-visual">
            <div className="dashed-circle-bg">
              <div className="radial-blur-bg"></div>

              <div className="phones-wrapper">
                <img src={phone1m1} alt="Undong App Dashboard Screen" className="new-phone-mockup phone-1" />
                <img src={phone2m2} alt="Undong App Leaderboard Screen" className="new-phone-mockup phone-2" />
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* PREMIUM MULTI-COLUMN FOOTER */}
      <footer>
        <div className="footer-top">
          <div className="footer-brand">
            <a className="logo" href="#" onClick={(e) => { e.preventDefault(); handleViewChange('home'); }}>
              <img
                src={logoImg}
                alt="UNDONG Logo"
                style={{
                  height: '24px',
                  width: 'auto',
                  objectFit: 'contain',
                  filter: 'none',
                  transform: 'translateY(-3.5px)'
                }}
              />
              <span className="undong-brand">UNDONG</span>
            </a>
            <p className="footer-brand-desc">
              Empowering individuals to move intentionally, transform physically, and thrive in all aspects of life through professional coaching and a dynamic community.
            </p>
          </div>

          <div>
            <div className="footer-col-title">Sitemap</div>
            <ul className="footer-menu">
              <li><a href="#home" onClick={(e) => { e.preventDefault(); handleViewChange('home'); }}>Home</a></li>
              <li><a href="#classes" onClick={(e) => { e.preventDefault(); handleViewChange('classes'); }}>Why Choose Us</a></li>
              <li><a href="#join" onClick={(e) => { e.preventDefault(); handleViewChange('join'); }}>Join Undong</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">About</div>
            <ul className="footer-menu">
              <li><a href="#introduction" onClick={(e) => { e.preventDefault(); handleViewChange('about', 'intro'); }}>Introduction</a></li>
              <li><a href="#directions" onClick={(e) => { e.preventDefault(); handleViewChange('about', 'direction'); }}>Vision & Mission</a></li>
              <li><a href="#leadership" onClick={(e) => { e.preventDefault(); handleViewChange('about', 'leadership'); }}>Our Founders</a></li>
              <li><a href="#blogs" onClick={(e) => { e.preventDefault(); handleViewChange('about', 'blogs'); }}>Blogs & Gallery</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Get In Touch</div>
            <div className="footer-contact-info">
              <div className="footer-contact-item">
                <Phone size={14} />
                +91 72081 29409
              </div>
              <div className="footer-contact-item">
                <Mail size={14} />
                info@undongofficial.com
              </div>

              {/* Social Media Buttons shifted here */}
              <div className="footer-socials" style={{ marginTop: '20px', display: 'flex', gap: '12px' }}>
                <a className="social-btn" href="https://x.com/undongofficial" target="_blank" rel="noopener noreferrer" onClick={() => showToast("Social Links", "Opening Twitter...", "success")}><TwitterIcon size={18} /></a>
                <a className="social-btn" href="https://www.linkedin.com/company/undongofficial/" target="_blank" rel="noopener noreferrer" onClick={() => showToast("Social Links", "Opening LinkedIn...", "success")}><LinkedinIcon size={18} /></a>
                <a className="social-btn" href="https://www.instagram.com/undongofficial" target="_blank" rel="noopener noreferrer" onClick={() => showToast("Social Links", "Opening Instagram...", "success")}><InstagramIcon size={18} /></a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">
            <div style={{ marginBottom: '4px', fontWeight: '500' }}>GO ATLEETE PRIVATE LIMITED</div>
            &copy; {new Date().getFullYear()} <span className="undong-brand">Undong</span>. All rights reserved. &middot; <a href="#" style={{ color: 'inherit', opacity: 0.6 }}>Privacy Policy</a> &middot; <a href="#" style={{ color: 'inherit', opacity: 0.6 }}>Terms of Service</a>
          </div>
        </div>
      </footer>
    </>
  );
}
