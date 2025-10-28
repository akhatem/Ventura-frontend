import { useState, useEffect } from 'react';
import { serviceModelsAPI, settingsAPI } from '../../services/api';
import '../../styles/components/TieredSection.css';

function TieredSection() {
  const [services, setServices] = useState([]);
  const [oemContent, setOemContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch services
      const servicesData = await serviceModelsAPI.getAll();
      setServices(servicesData);

      // Fetch OEM Integration content from settings
      const settingsData = await settingsAPI.getAll();
      if (settingsData && settingsData.length > 0 && settingsData[0].oemIntegration) {
        setOemContent(settingsData[0].oemIntegration);
      }
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  };

  const getServiceCardClass = (service) => {
    const typeName = service.serviceType?.name?.toLowerCase() || '';
    const serviceName = service.name?.toLowerCase() || '';

    if (typeName.includes('core') || serviceName.includes('core') || serviceName.includes('tactical')) {
      return 'tiered-section__card--core';
    }
    if (typeName.includes('secure') || serviceName.includes('secure') || serviceName.includes('regulatory')) {
      return 'tiered-section__card--secure';
    }
    if (typeName.includes('strategic') || serviceName.includes('strategic') || serviceName.includes('institutional')) {
      return 'tiered-section__card--strategic';
    }
    return '';
  };

  const getServiceLabel = (service) => {
    // Use service type name if available
    if (service.serviceType && service.serviceType.name) {
      return service.serviceType.name.toUpperCase();
    }

    // Fallback to determining from service name
    const serviceName = service.name?.toLowerCase() || '';
    if (serviceName.includes('core') || serviceName.includes('tactical')) return 'CORE';
    if (serviceName.includes('secure') || serviceName.includes('regulatory')) return 'SECURE';
    if (serviceName.includes('strategic') || serviceName.includes('institutional')) return 'STRATEGIC';
    return '';
  };

  if (loading) {
    return (
      <section id="services" className="tiered-section">
        <div className="tiered-section__container">
          <p>Loading...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="services" className="tiered-section">
      <div className="tiered-section__container">
        <h2 className="tiered-section__title">Tiered Service Model</h2>
        <p className="tiered-section__subtitle">
          From tactical enablement to institutional-grade execution, we provide scalable
          solutions that grow with your compliance needs.
        </p>

        <div className="tiered-section__grid">
          {services
            .filter(service => service.isAvailable)
            .map((service) => (
              <div
                key={service.id}
                className={`tiered-section__card ${getServiceCardClass(service)}`}
              >
                {getServiceLabel(service) && (
                  <div className="tiered-section__label">{getServiceLabel(service)}</div>
                )}
                <h3 className="tiered-section__card-title">{service.name}</h3>
                <div
                  className="tiered-section__card-content"
                  dangerouslySetInnerHTML={{ __html: service.description }}
                />
              </div>
            ))}

          {oemContent && (
            <div className="tiered-section__oem-card">
              <div
                className="tiered-section__oem-content"
                dangerouslySetInnerHTML={{ __html: oemContent }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default TieredSection;