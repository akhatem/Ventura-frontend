import { useState, useEffect } from 'react';
import { settingsAPI, serviceModelsAPI } from '../../services/api';
import '../../styles/components/Footer.css';
import venturaLogo from '../../assets/ventura-logo.png';

function Footer() {
  const [contactInfo, setContactInfo] = useState({
    email: 'info@venturatradinggroup.com',
    mobile: '+20 111 333 3412',
    phoneNumber: '',
    website: 'www.venturatradinggroup.com',
    companyLocation: ''
  });
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchContactInfo();
    fetchServices();
  }, []);

  const fetchContactInfo = async () => {
    try {
      const data = await settingsAPI.getAll();
      if (data && data.length > 0) {
        setContactInfo({
          email: data[0].email || contactInfo.email,
          mobile: data[0].mobile || contactInfo.mobile,
          phoneNumber: data[0].phoneNumber || '',
          website: data[0].website || contactInfo.website,
          companyLocation: data[0].companyLocation || ''
        });
      }
    } catch (err) {
      console.error('Failed to fetch contact information:', err);
    }
  };

  const fetchServices = async () => {
    try {
      const data = await serviceModelsAPI.getAll();
      setServices(data);
    } catch (err) {
      console.error('Failed to fetch services:', err);
    }
  };

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__content">
          <div className="footer__brand">
              <div className="footer__logo">
                <img src={venturaLogo} alt="Ventura Trading Logo" width="100" height="100" />
                <h3 className="footer__brand-title">Ventura Trading</h3>
            </div>
            <p className="footer__tagline">Charting Trade. Delivering Trust.</p>
            <p className="footer__description">
              Engineering institutional-grade trade infrastructure for
              compliance-first operations worldwide.
            </p>
          </div>

          <div className="footer__links">
            <div className="footer__column">
              <h4 className="footer__column-title">Contact Information</h4>
              <ul className="footer__column-list">
                {contactInfo.email && (
                  <li className="footer__column-item">
                    <a href={`mailto:${contactInfo.email}`} className="footer__column-link">
                      {contactInfo.email}
                    </a>
                  </li>
                )}
                {contactInfo.mobile && (
                  <li className="footer__column-item">
                    <a href={`tel:${contactInfo.mobile.replace(/\s/g, '')}`} className="footer__column-link">
                      {contactInfo.mobile}
                    </a>
                  </li>
                )}
                {contactInfo.phoneNumber && (
                  <li className="footer__column-item">
                    <a href={`tel:${contactInfo.phoneNumber.replace(/\s/g, '')}`} className="footer__column-link">
                      {contactInfo.phoneNumber}
                    </a>
                  </li>
                )}
                {contactInfo.website && (
                  <li className="footer__column-item">
                    <a href={`https://${contactInfo.website.replace(/^https?:\/\//, '')}`} className="footer__column-link" target="_blank" rel="noopener noreferrer">
                      {contactInfo.website}
                    </a>
                  </li>
                )}
                {contactInfo.companyLocation && (
                  <li className="footer__column-item">
                    <span className="footer__column-link">{contactInfo.companyLocation}</span>
                  </li>
                )}
              </ul>
            </div>

            <div className="footer__column">
              <h4 className="footer__column-title">Services</h4>
              <ul className="footer__column-list">
                {services.length > 0 ? (
                  services.map((service) => (
                    <li key={service.id} className="footer__column-item">
                      <a href="#services" className="footer__column-link">
                        {service.serviceType && service.serviceType.name ? (
                          <>{service.serviceType.name.toUpperCase()} - {service.name}</>
                        ) : (
                          service.name
                        )}
                      </a>
                    </li>
                  ))
                ) : (
                  <>
                    <li className="footer__column-item"><a href="#services" className="footer__column-link">CORE - Tactical Enablement</a></li>
                    <li className="footer__column-item"><a href="#services" className="footer__column-link">SECURE - Regulatory Control</a></li>
                    <li className="footer__column-item"><a href="#services" className="footer__column-link">STRATEGIC - Institutional Execution</a></li>
                    <li className="footer__column-item"><a href="#services" className="footer__column-link">OEM Integration</a></li>
                  </>
                )}
              </ul>
            </div>

            <div className="footer__column">
              <h4 className="footer__column-title">Company</h4>
              <ul className="footer__column-list">
                <li className="footer__column-item"><a href="#about" className="footer__column-link">About Us</a></li>
                <li className="footer__column-item"><a href="#global-section" className="footer__column-link">Global Footprint</a></li>
                <li className="footer__column-item"><a href="#compliance" className="footer__column-link">Compliance Hub</a></li>
                <li className="footer__column-item"><a href="#contact" className="footer__column-link">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__copyright">
            © 2024 Ventura Trading Group. All rights reserved.
          </div>
          <div className="footer__philosophy">
            Trust isn't claimed. It's engineered.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;