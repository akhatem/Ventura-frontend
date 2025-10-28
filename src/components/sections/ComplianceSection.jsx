import { useState, useEffect } from 'react';
import { complianceAPI, settingsAPI } from '../../services/api';
import '../../styles/components/ComplianceSection.css';

function ComplianceSection() {
  const [complianceItems, setComplianceItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [complianceTitleWithDescription, setComplianceTitleWithDescription] = useState('');

  useEffect(() => {
    fetchCompliance();
    fetchSettings();
  }, []);

  const fetchCompliance = async () => {
    try {
      setLoading(true);
      const data = await complianceAPI.getAll(true); // ordered=true
      setComplianceItems(data);
    } catch (err) {
      console.error('Failed to fetch compliance data:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSettings = async () => {
    try {
      const data = await settingsAPI.getAll();
      if (data && data.length > 0 && data[0].complianceTitleWithDescription) {
        setComplianceTitleWithDescription(data[0].complianceTitleWithDescription);
      }
    } catch (err) {
      console.error('Failed to fetch settings:', err);
    }
  };

  if (loading) {
    return (
      <section id="compliance" className="compliance-section">
        <div className="compliance-section__container">
          <p>Loading...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="compliance" className="compliance-section">
      <div className="compliance-section__container">
        <div className="compliance-section__header">
          <div className="compliance-section__suite">
            {complianceTitleWithDescription ? (
              <div
                className="compliance-section__suite-content"
                dangerouslySetInnerHTML={{ __html: complianceTitleWithDescription }}
              />
            ) : (
              <>
                <h3 className="compliance-section__suite-title">Full Compliance Suite</h3>
                <p className="compliance-section__suite-description">Institutional-grade documentation and certification management</p>
              </>
            )}
          </div>
        </div>

        <div className="compliance-section__grid">
          {complianceItems.map((item, index) => (
            <div key={item.id} className="compliance-section__category">
              <div className="compliance-section__category-header">
                <div className="compliance-section__category-number">{item.priority || index + 1}</div>
                <h4 className="compliance-section__category-title">{item.title}</h4>
              </div>
              <div dangerouslySetInnerHTML={{ __html: item.description }}></div>
            </div>
          ))}
        </div>

        <div className="compliance-section__audit">
          <h3 className="compliance-section__audit-title">Audit-Ready Documentation</h3>
          <p className="compliance-section__audit-description">
            Every document in our compliance suite is designed for institutional scrutiny, regulatory review,
            and audit readiness — ensuring your operations meet the highest standards of transparency and
            legal compliance.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ComplianceSection;