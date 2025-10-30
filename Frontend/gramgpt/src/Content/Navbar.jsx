import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-icon">🌾</span>
          <span className="logo-text">Gram<span className="accent">GPT</span></span>
        </div>

        <div className="nav-links">
          <Link to="/Home" className="nav-link">होम</Link>
          <Link to="/Advice" className="nav-link">सलाह</Link>
          <Link to="/Dashboard" className="nav-link">NGO डैशबोर्ड</Link>
          <Link to="/About" className="nav-link">हमारे बारे में</Link>
        </div>

        <div className="nav-actions">
          <Link to="/Login" className="btn btn-outline">लॉगिन</Link>
          <Link to="/Signup" className="btn btn-primary">शुरू करें →</Link>
        </div>

        <button className="menu-toggle" onClick={toggleMenu}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={toggleMenu}>होम</Link>
          <Link to="/Advice" onClick={toggleMenu}>सलाह</Link>
          <Link to="/Dashboard" onClick={toggleMenu}>NGO डैशबोर्ड</Link>
          <Link to="/About" onClick={toggleMenu}>हमारे बारे में</Link>
          <Link to="/Login" onClick={toggleMenu}>लॉगिन</Link>
          <Link to="/Signup" onClick={toggleMenu} className="btn btn-primary">शुरू करें</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
