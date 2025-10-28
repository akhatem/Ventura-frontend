import { useState, useEffect } from 'react';
import ColorPickerQuill from '../../components/common/ColorPickerQuill';
import { commoditiesAPI } from '../../services/api';
import { quillModules, quillFormats } from '../../utils/quillConfig';
import './AdminPages.css';

function Commodities() {
  const [commodities, setCommodities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingCommodity, setEditingCommodity] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });

  useEffect(() => {
    fetchCommodities();
  }, []);

  const fetchCommodities = async () => {
    try {
      setLoading(true);
      const data = await commoditiesAPI.getAll();
      setCommodities(data);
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
      if (editingCommodity) {
        await commoditiesAPI.update(editingCommodity.id, formData);
      } else {
        await commoditiesAPI.create(formData);
      }
      fetchCommodities();
      closeModal();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this commodity?')) {
      try {
        await commoditiesAPI.delete(id);
        fetchCommodities();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const openModal = (commodity = null) => {
    if (commodity) {
      setEditingCommodity(commodity);
      setFormData({ name: commodity.name, description: commodity.description });
    } else {
      setEditingCommodity(null);
      setFormData({ name: '', description: '' });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingCommodity(null);
    setFormData({ name: '', description: '' });
  };

  const stripHtml = (html) => {
    const tmp = document.createElement('DIV');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  if (loading) return <div className="admin-page"><p>Loading...</p></div>;

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1 className="page-title">Commodities Management</h1>
        <button className="btn-primary" onClick={() => openModal()}>Add Commodity</button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="page-content">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {commodities.map((commodity) => (
              <tr key={commodity.id}>
                <td>{commodity.id}</td>
                <td>{commodity.name}</td>
                <td dangerouslySetInnerHTML={{ __html: commodity.description }}></td>
                <td>
                  <button className="btn-edit" onClick={() => openModal(commodity)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(commodity.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {commodities.length === 0 && <p className="no-data">No commodities found.</p>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingCommodity ? 'Edit Commodity' : 'Add Commodity'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <ColorPickerQuill
                  value={formData.description}
                  onChange={(value) => setFormData({ ...formData, description: value })}
                  formats={quillFormats}
                  className="rich-text-editor"
                />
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

export default Commodities;
