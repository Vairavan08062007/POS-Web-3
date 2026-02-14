import React, { useState, useEffect } from 'react';
import './Header.css';

function Header({ activeSection, onSectionChange, userRole, onLogout, visibleSections = {} }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleNavClick = (section) => {
    onSectionChange(section);
    setMenuOpen(false);
  };

  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo */}
        <div className="logo" onClick={() => handleNavClick('home')}>
          <span className="logo-icon">⚡</span>
          <h2>POSBill</h2>
        </div>

        {/* Mobile Toggle */}
        <button className={`mobile-toggle ${menuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Navigation & Actions */}
        <div className={`nav-wrapper ${menuOpen ? 'nav-open' : ''}`}>
          <nav className="nav-menu">
            {['home', 'features', 'pricing', 'demo', 'contact'].map((section) => (
              (visibleSections[section] !== false) && (
                <a
                  key={section}
                  href={`#${section}`}
                  className={`nav-link ${activeSection === section ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); handleNavClick(section); }}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              )
            ))}

            {/* Admin Links */}
            {userRole === 'admin' && (
              <a
                href="#sectioncontrol"
                className={`nav-link admin-link ${activeSection === 'sectioncontrol' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick('sectioncontrol'); }}
              >
                Dashboard
              </a>
            )}
          </nav>

          {/* User Actions */}
          <div className="header-actions">
            <span className={`role-badge ${userRole}`}>
              {userRole === 'admin' ? 'Admin' : 'Customer'}
            </span>
            <button className="btn-logout" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;