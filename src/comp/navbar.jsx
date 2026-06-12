import React, { useState, useEffect } from 'react';
import './navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Handle scroll effect — listen on .scroll-container since that's the scrolling element
  useEffect(() => {
    const container = document.querySelector('.scroll-container');
    if (!container) return;
    const handleScroll = () => {
      setIsScrolled(container.scrollTop > 10);
    };
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll the target section into view inside .scroll-container
  const handleNavClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    const targetId = e.currentTarget.getAttribute('href').replace('#', '');
    const target = document.getElementById(targetId);
    const container = document.querySelector('.scroll-container');
    if (target && container) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className={`liquid-glass-navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="liquid-glass-container">
        {/* Liquid Glass Effect Background */}
        <div className="liquid-glass-bg"></div>
        {/* Overlay for mobile dropdown */}
        <div
          className={`navbar-dropdown-overlay${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(false)}
          aria-hidden={!menuOpen}
        ></div>
        {/* Main Navbar Content */}
        <div className="navbar-content">
          {/* Logo/Brand */}
          <div className="navbar-brand">
            <div className="brand-icon"></div>
            <span className="brand-text">Ravi Photo</span>
          </div>

          {/* Hamburger for mobile */}
          <button
            className="navbar-hamburger"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="navbar-links"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
            tabIndex={0}
            style={{background: 'none', border: 'none', outline: 'none', padding: 0}}
          >
            <span className="hamburger-bar"></span>
            <span className="hamburger-bar"></span>
            <span className="hamburger-bar"></span>
          </button>

          {/* Navigation Links */}
          <div className={`navbar-links${menuOpen ? ' open' : ''}`}>
            <a href="#hero" className="nav-link" onClick={handleNavClick}>
              <span className="link-text">HOME</span>
              <div className="link-glow"></div>
            </a>
            <a href="#circularGallery" className="nav-link" onClick={handleNavClick}>
              <span className="link-text">GALLERY</span>
              <div className="link-glow"></div>
            </a>
            <a href="#cardSwapSection" className="nav-link" onClick={handleNavClick}>
              <span className="link-text">SERVICES</span>
              <div className="link-glow"></div>
            </a>
            <a href="#Titlecard" className="nav-link book-now" onClick={handleNavClick}>
              <span className="link-text">CONTACT US</span>
              <div className="link-glow"></div>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;