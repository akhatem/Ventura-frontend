import { useState, useEffect } from 'react';
import { countriesAPI, continentsAPI } from '../../services/api';
import './AdminPages.css';

function Countries() {
  const [countries, setCountries] = useState([]);
  const [continents, setContinents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingCountry, setEditingCountry] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    continentId: ''
  });

  useEffect(() => {
    fetchCountries();
    fetchContinents();
  }, []);

  const fetchCountries = async () => {
    try {
      setLoading(true);
      const data = await countriesAPI.getAll();
      setCountries(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchContinents = async () => {
    try {
      const data = await continentsAPI.getAll();
      setContinents(data);
    } catch (err) {
      console.error('Error fetching continents:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCountry) {
        await countriesAPI.update(editingCountry.id, formData);
        setSuccess('Country updated successfully!');
      } else {
        await countriesAPI.create(formData);
        setSuccess('Country created successfully!');
      }
      fetchCountries();
      closeModal();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this country?')) {
      try {
        await countriesAPI.delete(id);
        setSuccess('Country deleted successfully!');
        fetchCountries();
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const openModal = (country = null) => {
    if (country) {
      setEditingCountry(country);
      setFormData({
        name: country.name,
        continentId: country.continentId || ''
      });
    } else {
      setEditingCountry(null);
      setFormData({
        name: '',
        continentId: ''
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingCountry(null);
    setFormData({
      name: '',
      continentId: ''
    });
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  if (loading) return <div className="admin-page"><p>Loading...</p></div>;

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1 className="page-title">Countries</h1>
        <button className="btn-primary" onClick={() => openModal()}>Add Country</button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="page-content">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Continent</th>
              <th>Created On</th>
              <th>Modified On</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {countries.map((country) => (
              <tr key={country.id}>
                <td>{country.id}</td>
                <td>{country.name}</td>
                <td>{country.continentName || 'N/A'}</td>
                <td>{formatDate(country.createdOn)}</td>
                <td>{formatDate(country.modifiedOn)}</td>
                <td>
                  <button className="btn-edit" onClick={() => openModal(country)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(country.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {countries.length === 0 && <p className="no-data">No countries found.</p>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingCountry ? 'Edit Country' : 'Add Country'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="Enter country name"
                />
              </div>

              <div className="form-group">
                <label>Continent *</label>
                <select
                  value={formData.continentId}
                  onChange={(e) => setFormData({ ...formData, continentId: e.target.value })}
                  required
                >
                  <option value="">Select a continent</option>
                  {continents.map((continent) => (
                    <option key={continent.id} value={continent.id}>
                      {continent.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn-primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Countries;
