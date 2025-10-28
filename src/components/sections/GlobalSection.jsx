import { useState, useEffect } from 'react';
import { continentsAPI, countriesAPI } from '../../services/api';
import '../../styles/components/GlobalSection.css';

function GlobalSection() {
  const [continents, setContinents] = useState([]);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [continentsData, countriesData] = await Promise.all([
        continentsAPI.getAll(),
        countriesAPI.getAll()
      ]);
      setContinents(continentsData);
      setCountries(countriesData);
    } catch (err) {
      console.error('Error fetching global footprint data:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    const statusLower = status?.toLowerCase() || '';
    if (statusLower.includes('established')) return 'global_section__status-badge--established';
    if (statusLower.includes('expansion')) return 'global_section__status-badge--expansion';
    if (statusLower.includes('active')) return 'global_section__status-badge--active';
    if (statusLower.includes('planning')) return 'global_section__status-badge--planning';
    return 'global_section__status-badge--established';
  };

  const getCountriesForContinent = (continentId) => {
    return countries.filter(country => country.continentId === continentId);
  };

  if (loading || !continents || continents.length === 0) {
    return null;
  }

  return (
    <section id="global-section" className="global_section">
      <div className="global_section__container">
        <h2 className="global_section__title">Global Footprint</h2>
        <p className="global_section__subtitle">
          Our strategic presence across key markets ensures comprehensive trade infrastructure
          and compliance support worldwide.
        </p>

        <div className="global_section__grid">
          {continents.map((continent) => {
            const continentCountries = getCountriesForContinent(continent.id);
            const primaryStatus = continent.continentStatus?.[0] || 'Established';

            return (
              <div key={continent.id} className="global_section__card">
                <h3 className="global_section__card-title">{continent.name}</h3>
                {continent.continentStatus && continent.continentStatus.length > 0 ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                    {continent.continentStatus.map((status, idx) => (
                      <div key={idx} className={`global_section__status-badge ${getStatusBadgeClass(status)}`}>
                        {status}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className={`global_section__status-badge ${getStatusBadgeClass(primaryStatus)}`}>
                    {primaryStatus}
                  </div>
                )}
                {continentCountries.length > 0 ? (
                  <ul className="global_section__countries">
                    {continentCountries.map((country) => (
                      <li key={country.id} className="global_section__country">
                        {country.name}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="global_section__description">Strategic entry in progress</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default GlobalSection;