import { useState, useEffect } from 'react';
import ColorPickerQuill from '../../components/common/ColorPickerQuill';
import { complianceAPI } from '../../services/api';
import { quillFormats } from '../../utils/quillConfig';
import './AdminPages.css';

function Compliance() {
  const [compliance, setCompliance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingCompliance, setEditingCompliance] = useState(null);
  const [formData, setFormData] = useState({
    priority: '',
    title: '',
    description: ''
  });

  useEffect(() => {
    fetchCompliance();
  }, []);

  const fetchCompliance = async () => {
    try {
      setLoading(true);
      const data = await complianceAPI.getAll(true); // ordered=true
      setCompliance(data);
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
      const submitData = {
        ...formData,
        priority: parseInt(formData.priority) || 0
      };

      if (editingCompliance) {
        await complianceAPI.update(editingCompliance.id, submitData);
      } else {
        await complianceAPI.create(submitData);
      }
      fetchCompliance();
      closeModal();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this compliance item?')) {
      try {
        await complianceAPI.delete(id);
        fetchCompliance();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const openModal = (item = null) => {
    if (item) {
      setEditingCompliance(item);
      setFormData({
        priority: item.priority || '',
        title: item.title,
        description: item.description
      });
    } else {
      setEditingCompliance(null);
      setFormData({
        priority: '',
        title: '',
        description: ''
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingCompliance(null);
    setFormData({
      priority: '',
      title: '',
      description: ''
    });
  };

  if (loading) return <div className="admin-page"><p>Loading...</p></div>;

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1 className="page-title">Compliance Management</h1>
        <button className="btn-primary" onClick={() => openModal()}>Add Compliance Item</button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="page-content">
        <table className="data-table">
          <thead>
            <tr>
              <th>Priority</th>
              <th>Title</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {compliance.map((item) => (
              <tr key={item.id}>
                <td>{item.priority}</td>
                <td>{item.title}</td>
                <td dangerouslySetInnerHTML={{ __html: item.description }}></td>
                <td>
                  <button className="btn-edit" onClick={() => openModal(item)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(item.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {compliance.length === 0 && <p className="no-data">No compliance items found.</p>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingCompliance ? 'Edit Compliance Item' : 'Add Compliance Item'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Priority (for ordering) *</label>
                <input
                  type="number"
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  required
                  min="1"
                />
              </div>
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description *</label>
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

export default Compliance;
