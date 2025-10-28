import { useState, useEffect } from 'react';
import { serviceTypesAPI } from '../../services/api';
import './AdminPages.css';

function ServiceTypes() {
  const [serviceTypes, setServiceTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingType, setEditingType] = useState(null);
  const [formData, setFormData] = useState({
    name: ''
  });

  useEffect(() => {
    fetchServiceTypes();
  }, []);

  const fetchServiceTypes = async () => {
    try {
      setLoading(true);
      const data = await serviceTypesAPI.getAll();
      setServiceTypes(data);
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
      if (editingType) {
        await serviceTypesAPI.update(editingType.id, formData);
        setSuccess('Service type updated successfully!');
      } else {
        await serviceTypesAPI.create(formData);
        setSuccess('Service type created successfully!');
      }
      fetchServiceTypes();
      closeModal();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service type?')) {
      try {
        await serviceTypesAPI.delete(id);
        setSuccess('Service type deleted successfully!');
        fetchServiceTypes();
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const openModal = (type = null) => {
    if (type) {
      setEditingType(type);
      setFormData({
        name: type.name
      });
    } else {
      setEditingType(null);
      setFormData({
        name: ''
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingType(null);
    setFormData({
      name: ''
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
        <h1 className="page-title">Service Types</h1>
        <button className="btn-primary" onClick={() => openModal()}>Add Service Type</button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="page-content">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Created On</th>
              <th>Modified On</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {serviceTypes.map((type) => (
              <tr key={type.id}>
                <td>{type.id}</td>
                <td>{type.name}</td>
                <td>{formatDate(type.createdOn)}</td>
                <td>{formatDate(type.modifiedOn)}</td>
                <td>
                  <button className="btn-edit" onClick={() => openModal(type)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(type.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {serviceTypes.length === 0 && <p className="no-data">No service types found.</p>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingType ? 'Edit Service Type' : 'Add Service Type'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="Enter service type name"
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

export default ServiceTypes;
