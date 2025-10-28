import { useState } from 'react';
import '../../styles/components/Header.css';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    setMobileMenuOpen(false); // Close mobile menu after clicking
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="header">
      <nav className="header__nav">
        <div className="header__container">
          <div className="header__logo">
            <span className="header__logo-text">Ventura Trading</span>
          </div>

          <button
            className="header__mobile-toggle"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span className={`header__hamburger ${mobileMenuOpen ? 'header__hamburger--open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          <ul className={`header__menu ${mobileMenuOpen ? 'header__menu--open' : ''}`}>
            <li className="header__menu-item"><a href="#home" className="header__menu-link" onClick={(e) => handleNavClick(e, 'home')}>Home</a></li>
            <li className="header__menu-item"><a href="#about" className="header__menu-link" onClick={(e) => handleNavClick(e, 'about')}>About</a></li>
            <li className="header__menu-item"><a href="#services" className="header__menu-link" onClick={(e) => handleNavClick(e, 'services')}>Services</a></li>
            <li className="header__menu-item"><a href="#compliance" className="header__menu-link" onClick={(e) => handleNavClick(e, 'compliance')}>Compliance</a></li>
            <li className="header__menu-item"><a href="#contact" className="header__menu-link" onClick={(e) => handleNavClick(e, 'contact')}>Contact Us</a></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Header;