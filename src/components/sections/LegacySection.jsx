import { useState, useEffect } from 'react';
import { settingsAPI } from '../../services/api';
import '../../styles/components/LegacySection.css';

function LegacySection() {
  const [aboutUs, setAboutUs] = useState('');
  const [philosophyBox, setPhilosophyBox] = useState('');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const data = await settingsAPI.getAll();
      if (data && data.length > 0) {
        if (data[0].aboutUs) {
          setAboutUs(data[0].aboutUs);
        }
        if (data[0].philosophyBox) {
          setPhilosophyBox(data[0].philosophyBox);
        }
      }
    } catch (err) {
      console.error('Failed to fetch settings:', err);
    }
  };

  return (
    <section id="about" className="legacy-section">
      <div className="legacy-section__container">
        <div className="legacy-section__content">
          <div className="legacy-section__text">
            <div dangerouslySetInnerHTML={{ __html: aboutUs }}></div>
          </div>
          <div className="legacy-section__image">
            <div className="legacy-section__philosophy-box">
              <div dangerouslySetInnerHTML={{ __html: philosophyBox }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LegacySection;
