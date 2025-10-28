import { useState, useEffect } from 'react';
import { settingsAPI } from '../../services/api';
import '../../styles/components/Hero.css';
import venturaLogo from '../../assets/ventura-logo.png';

function Hero() {
  const [heroDescription, setHeroDescription] = useState('');
  const [companyProfilePdf, setCompanyProfilePdf] = useState(null);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const data = await settingsAPI.getAll();
      if (data && data.length > 0) {
        if (data[0].heroDescription) {
          setHeroDescription(data[0].heroDescription);
        }
        if (data[0].companyProfilePdf) {
          setCompanyProfilePdf(data[0].companyProfilePdf);
        }
      }
    } catch (err) {
      console.error('Failed to fetch settings:', err);
    }
  };

  const handleDownloadPdf = () => {
    if (companyProfilePdf) {
      const link = document.createElement('a');
      link.href = companyProfilePdf;
      link.download = 'Ventura-Trading-Company-Profile.pdf';
      link.click();
    } else {
      alert('Company profile is not available at the moment.');
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero__content">
        <div className="hero__logo">
          <img src={venturaLogo} alt="Ventura Trading Logo" width="200" height="200" />
        </div>
        <h1 className="hero__title">Ventura Trading</h1>
        <p className="hero__subtitle">Global Trade, Engineered for Compliance.</p>
        <p className="hero__description" dangerouslySetInnerHTML={{ __html: heroDescription }}></p>
        <div className="hero__buttons">
          <button className="hero__btn-primary" onClick={(e) => handleNavClick(e, 'contact')}>Request Qouta</button>
          {/* <li className="header__menu-item"><a href="#contact" className="header__menu-link" onClick={(e) => handleNavClick(e, 'contact')}>Contact Us</a></li> */}
          <button className="hero__btn-secondary" onClick={handleDownloadPdf}>Download Company Profile</button>
        </div>
        <div className="hero__features">
          <div className="hero__feature">
            <span className="hero__feature-icon">✓</span>
            <span>Compliance-First Approach</span>
          </div>
          <div className="hero__feature">
            <span className="hero__feature-icon">⚙</span>
            <span>End-to-End Infrastructure</span>
          </div>
          <div className="hero__feature">
            <span className="hero__feature-icon">🔧</span>
            <span>OEM-Ready Execution</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
