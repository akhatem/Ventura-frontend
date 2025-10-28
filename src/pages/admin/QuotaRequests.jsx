import { useState, useEffect } from 'react';
import { quotaRequestsAPI } from '../../services/api';
import './AdminPages.css';

function QuotaRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const data = await quotaRequestsAPI.getAll();
      setRequests(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this quota request?')) {
      try {
        await quotaRequestsAPI.delete(id);
        fetchRequests();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const openDetailModal = (request) => {
    setSelectedRequest(request);
    setShowDetailModal(true);
  };

  const closeDetailModal = () => {
    setShowDetailModal(false);
    setSelectedRequest(null);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString();
  };

  if (loading) return <div className="admin-page"><p>Loading...</p></div>;

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1 className="page-title">Quota Requests</h1>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="page-content">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Company</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <tr key={request.id}>
                <td>{request.id}</td>
                <td>{request.fullName}</td>
                <td>{request.companyName}</td>
                <td>{request.email}</td>
                <td>{request.mobile}</td>
                <td>
                  <button className="btn-edit" onClick={() => openDetailModal(request)}>View Details</button>
                  <button className="btn-delete" onClick={() => handleDelete(request.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {requests.length === 0 && <p className="no-data">No quota requests found.</p>}
      </div>

      {showDetailModal && selectedRequest && (
        <div className="modal-overlay" onClick={closeDetailModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Quota Request Details</h2>
            <div className="request-details">
              <div className="detail-item">
                <span className="detail-label">Full Name</span>
                <span className="detail-value">{selectedRequest.fullName}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Company Name</span>
                <span className="detail-value">{selectedRequest.companyName}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email</span>
                <span className="detail-value">{selectedRequest.email}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Mobile</span>
                <span className="detail-value">{selectedRequest.mobile}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Service Type</span>
                <span className="detail-value">{selectedRequest?.serviceType?.name || "N/A" }</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Commodity</span>
                <span className="detail-value">{selectedRequest?.commodity?.name || "N/A" }</span>
              </div>
              <div className="detail-item" style={{ gridColumn: '1 / -1' }}>
                <span className="detail-label">Note</span>
                <span className="detail-value">{selectedRequest.note || 'No note provided'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Requested On</span>
                <span className="detail-value">{formatDate(selectedRequest.requestDate)}</span>
              </div>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={closeDetailModal}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuotaRequests;
