import { useState, useEffect } from 'react';
import { continentsAPI } from '../../services/api';
import './AdminPages.css';

function Continents() {
  const [continents, setContinents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingContinent, setEditingContinent] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    continentStatus: []
  });
  const [statusInput, setStatusInput] = useState('');

  useEffect(() => {
    fetchContinents();
  }, []);

  const fetchContinents = async () => {
    try {
      setLoading(true);
      const data = await continentsAPI.getAll();
      setContinents(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingContinent) {
        await continentsAPI.update(editingContinent.id, formData);
        setSuccess('Continent updated successfully!');
      } else {
        await continentsAPI.create(formData);
        setSuccess('Continent created successfully!');
      }
      fetchContinents();
      closeModal();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this continent?')) {
      try {
        await continentsAPI.delete(id);
        setSuccess('Continent deleted successfully!');
        fetchContinents();
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const openModal = (continent = null) => {
    if (continent) {
      setEditingContinent(continent);
      setFormData({
        name: continent.name,
        continentStatus: continent.continentStatus || []
      });
    } else {
      setEditingContinent(null);
      setFormData({
        name: '',
        continentStatus: []
      });
    }
    setStatusInput('');
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingContinent(null);
    setFormData({
      name: '',
      continentStatus: []
    });
    setStatusInput('');
  };

  const addStatus = () => {
    if (statusInput.trim()) {
      setFormData(prev => ({
        ...prev,
        continentStatus: [...prev.continentStatus, statusInput.trim()]
      }));
      setStatusInput('');
    }
  };

  const removeStatus = (index) => {
    setFormData(prev => ({
      ...prev,
      continentStatus: prev.continentStatus.filter((_, i) => i !== index)
    }));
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
        <h1 className="page-title">Continents</h1>
        <button className="btn-primary" onClick={() => openModal()}>Add Continent</button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="page-content">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Status Tags</th>
              <th>Created On</th>
              <th>Modified On</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {continents.map((continent) => (
              <tr key={continent.id}>
                <td>{continent.id}</td>
                <td>{continent.name}</td>
                <td>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                    {continent.continentStatus && continent.continentStatus.length > 0 ? (
                      continent.continentStatus.map((status, idx) => (
                        <span key={idx} className="status-badge status-approved" style={{ fontSize: '0.8rem' }}>
                          {status}
                        </span>
                      ))
                    ) : (
                      <span style={{ color: '#999' }}>No status</span>
                    )}
                  </div>
                </td>
                <td>{formatDate(continent.createdOn)}</td>
                <td>{formatDate(continent.modifiedOn)}</td>
                <td>
                  <button className="btn-edit" onClick={() => openModal(continent)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(continent.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {continents.length === 0 && <p className="no-data">No continents found.</p>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingContinent ? 'Edit Continent' : 'Add Continent'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="Enter continent name"
                />
              </div>

              <div className="form-group">
                <label>Status Tags</label>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <input
                    type="text"
                    value={statusInput}
                    onChange={(e) => setStatusInput(e.target.value)}
                    placeholder="Enter status (e.g., Established, Expansion underway)"
                    style={{ flex: 1 }}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addStatus();
                      }
                    }}
                  />
                  <button type="button" className="btn-secondary" onClick={addStatus}>Add</button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {formData.continentStatus.map((status, idx) => (
                    <span key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', padding: '0.25rem 0.5rem', background: '#e0f2fe', borderRadius: '4px', fontSize: '0.9rem' }}>
                      {status}
                      <button
                        type="button"
                        onClick={() => removeStatus(idx)}
                        style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', fontSize: '1rem', padding: '0', marginLeft: '0.25rem' }}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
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

export default Continents;
