import { useState, useEffect } from 'react';
import ColorPickerQuill from '../../components/common/ColorPickerQuill';
import { serviceModelsAPI, serviceTypesAPI } from '../../services/api';
import { quillModules, quillFormats } from '../../utils/quillConfig';
import './AdminPages.css';

function Services() {
  const [services, setServices] = useState([]);
  const [serviceTypes, setServiceTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    isAvailable: true,
    parentServiceId: null,
    serviceTypeId: null
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [servicesData, typesData] = await Promise.all([
        serviceModelsAPI.getAll(),
        serviceTypesAPI.getAll()
      ]);
      setServices(servicesData);
      setServiceTypes(typesData);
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
        parentServiceId: formData.parentServiceId || null,
        serviceTypeId: formData.serviceTypeId || null
      };

      if (editingService) {
        await serviceModelsAPI.update(editingService.id, submitData);
      } else {
        await serviceModelsAPI.create(submitData);
      }
      fetchData();
      closeModal();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await serviceModelsAPI.delete(id);
        fetchData();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const openModal = (service = null) => {
    if (service) {
      setEditingService(service);
      setFormData({
        name: service.name,
        description: service.description,
        isAvailable: service.isAvailable,
        parentServiceId: service.parentServiceId || '',
        serviceTypeId: service.serviceTypeId || ''
      });
    } else {
      setEditingService(null);
      setFormData({
        name: '',
        description: '',
        isAvailable: true,
        parentServiceId: '',
        serviceTypeId: ''
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingService(null);
    setFormData({
      name: '',
      description: '',
      isAvailable: true,
      parentServiceId: '',
      serviceTypeId: ''
    });
  };

  const getServiceTypeName = (service) => {
    // Check if service has serviceType object directly
    if (service.serviceType && service.serviceType.name) {
      return service.serviceType.name;
    }
    // Fallback to serviceTypeId lookup
    if (service.serviceTypeId) {
      const type = serviceTypes.find(t => t.id === service.serviceTypeId);
      return type ? type.name : 'N/A';
    }
    return 'N/A';
  };

  const getParentServiceName = (parentServiceId) => {
    const parent = services.find(s => s.id === parentServiceId);
    return parent ? parent.name : 'N/A';
  };

  if (loading) return <div className="admin-page"><p>Loading...</p></div>;

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1 className="page-title">Services Management</h1>
        <button className="btn-primary" onClick={() => openModal()}>Add Service</button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="page-content">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Service Type</th>
              <th>Parent Service</th>
              <th>Available</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr key={service.id}>
                <td>{service.id}</td>
                <td>{service.name}</td>
                <td dangerouslySetInnerHTML={{ __html: service.description }}></td>
                <td>{getServiceTypeName(service)}</td>
                <td>{getParentServiceName(service.parentServiceId)}</td>
                <td>
                  <span className={`status-badge ${service.isAvailable ? 'status-approved' : 'status-rejected'}`}>
                    {service.isAvailable ? 'Available' : 'Unavailable'}
                  </span>
                </td>
                <td>
                  <button className="btn-edit" onClick={() => openModal(service)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(service.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {services.length === 0 && <p className="no-data">No services found.</p>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingService ? 'Edit Service' : 'Add Service'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
              <div className="form-group">
                <label>Service Type (optional)</label>
                <select
                  value={formData.serviceTypeId}
                  onChange={(e) => setFormData({ ...formData, serviceTypeId: e.target.value })}
                >
                  <option value="">Select Service Type</option>
                  {serviceTypes.map(type => (
                    <option key={type.id} value={type.id}>{type.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Parent Service (optional)</label>
                <select
                  value={formData.parentServiceId}
                  onChange={(e) => setFormData({ ...formData, parentServiceId: e.target.value })}
                >
                  <option value="">Select Parent Service</option>
                  {services.filter(s => !editingService || s.id !== editingService.id).map(service => (
                    <option key={service.id} value={service.id}>{service.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.isAvailable}
                    onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                  />
                  <span>Available</span>
                </label>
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

export default Services;
