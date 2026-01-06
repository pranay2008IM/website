import React, { useState, useEffect } from 'react';
import '../styles/Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [infoPanelOpen, setInfoPanelOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 0;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleInfoPanel = (e) => {
    e.preventDefault();
    setInfoPanelOpen(!infoPanelOpen);
  };

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''} ${infoPanelOpen ? 'header-hidden' : ''}`}>
        <div className="logo">
          <span className="logo-text">ROUGH WORK STUDIO</span>
        </div>
        <div className="desktop-nav">
          <a href="#info" className="nav-link info-link" onClick={toggleInfoPanel}>
            Info
            <div className="link-underline"></div>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="nav-link">
            <svg className="instagram-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="20" height="20" rx="6" stroke="currentColor" strokeWidth="1.5"/>
              <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5"/>
              <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/>
            </svg>
          </a>
        </div>
        <div className="mobile-header">
          <div className="mobile-links">
            <a href="#info" className="nav-link info-link" onClick={toggleInfoPanel}>
              Info
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="nav-link">
              <svg className="instagram-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="6" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/>
              </svg>
            </a>
          </div>
        </div>
      </header>

      <div className={`info-panel ${infoPanelOpen ? 'open' : ''}`}>
        <div className="info-panel-content">
          <button className="close-button" onClick={toggleInfoPanel}>
            <span className="close-icon"></span>
          </button>

          <div className="panel-flex">
            <div className="about-section">
              <div className='aboutheader'><p>About Us</p></div>
              {/*<p>DraftOne is a creative studio specializing in design and motion graphics. We craft unique visual experiences that bring ideas to life through animation and interactive design.</p>
              <p>With a focus on detail and innovation, we transform concepts into captivating visual narratives that resonate with audiences and leave lasting impressions.</p>*/}
              <b><p>ROUGH WORKS STUDIO is a premier 3D motion design studio, renowned for crafting visually stunning and emotionally engaging animated content tailored for top-tier brands and leading creative agencies worldwide. Based in the vibrant city of Hyderabad, our studio serves as a creative powerhouse, bringing together a team of visionary artists, technologists, and innovators dedicated to redefining the boundaries of design and graphics technology</p></b>
            </div>

            <div className="contact-section">
              <h3>Get in Touch</h3>
              <a href="mailto:frames.studio" className="email-link">DraftOne@gmail.com</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
