import { useState, useEffect } from 'react';
import ColorPickerQuill from '../../components/common/ColorPickerQuill';
import { settingsAPI } from '../../services/api';
import { quillModules, quillFormats } from '../../utils/quillConfig';
import './AdminPages.css';

function Settings() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [formData, setFormData] = useState({
    email: '',
    mobile: '',
    phoneNumber: '',
    companyLocation: '',
    website: '',
    companyProfilePdf: '',
    aboutUs: '',
    philosophyBox: '',
    heroDescription: '',
    oemIntegration: '',
    question: '',
    complianceTitleWithDescription: ''
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const data = await settingsAPI.getAll();
      if (data && data.length > 0) {
        setSettings(data[0]);
        setFormData(data[0]);
      }
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, companyProfilePdf: reader.result });
      };
      reader.readAsDataURL(file);
    } else {
      setError('Please select a valid PDF file');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (settings && settings.id) {
        await settingsAPI.update(settings.id, formData);
        setSuccess('Settings updated successfully!');
      } else {
        await settingsAPI.create(formData);
        setSuccess('Settings created successfully!');
      }
      fetchSettings();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.message);
    }
  };

  const downloadPdf = () => {
    if (formData.companyProfilePdf) {
      const link = document.createElement('a');
      link.href = formData.companyProfilePdf;
      link.download = 'company-profile.pdf';
      link.click();
    }
  };

  if (loading) return <div className="admin-page"><p>Loading...</p></div>;

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="page-content">
        <form onSubmit={handleSubmit}>
          <h3 style={{ marginBottom: '1.5rem', color: '#1a1a1a' }}>Contact Information</h3>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Mobile</label>
            <input
              type="text"
              value={formData.mobile}
              onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="text"
              value={formData.phoneNumber}
              onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Company Location</label>
            <input
              type="text"
              value={formData.companyLocation}
              onChange={(e) => setFormData({ ...formData, companyLocation: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Website</label>
            <input
              type="text"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              placeholder="www.example.com"
            />
          </div>

          <h3 style={{ margin: '2rem 0 1.5rem', color: '#1a1a1a' }}>Company Profile PDF</h3>

          <div className="form-group">
            <label>Upload PDF</label>
            <div className="file-upload" onClick={() => document.getElementById('pdf-upload').click()}>
              <input
                id="pdf-upload"
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
              />
              <p>Click to upload company profile PDF</p>
              <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>PDF files only</p>
            </div>
            {formData.companyProfilePdf && (
              <div className="file-info">
                <p>PDF uploaded successfully</p>
                <button type="button" className="btn-secondary" onClick={downloadPdf} style={{ marginTop: '0.5rem' }}>
                  Download PDF
                </button>
              </div>
            )}
          </div>

          <h3 style={{ margin: '2rem 0 1.5rem', color: '#1a1a1a' }}>Content Settings</h3>

          <div className="form-group">
            <label>About Us</label>
            <ColorPickerQuill
              value={formData.aboutUs}
              onChange={(value) => setFormData({ ...formData, aboutUs: value })}
              formats={quillFormats}
              className="rich-text-editor"
            />
          </div>

          <div className="form-group">
            <label>Philosophy Box</label>
            <ColorPickerQuill
              value={formData.philosophyBox}
              onChange={(value) => setFormData({ ...formData, philosophyBox: value })}
              formats={quillFormats}
              className="rich-text-editor"
            />
          </div>

          <div className="form-group">
            <label>Hero Description</label>
            <ColorPickerQuill
              value={formData.heroDescription}
              onChange={(value) => setFormData({ ...formData, heroDescription: value })}
              formats={quillFormats}
              className="rich-text-editor"
            />
          </div>

          <div className="form-group">
            <label>OEM Integration</label>
            <ColorPickerQuill
              value={formData.oemIntegration}
              onChange={(value) => setFormData({ ...formData, oemIntegration: value })}
              formats={quillFormats}
              className="rich-text-editor"
            />
          </div>

          <div className="form-group">
            <label>Question</label>
            <ColorPickerQuill
              value={formData.question}
              onChange={(value) => setFormData({ ...formData, question: value })}
              formats={quillFormats}
              className="rich-text-editor"
            />
          </div>

          <div className="form-group">
            <label>Compliance Title & Description (Blue Box)</label>
            <ColorPickerQuill
              value={formData.complianceTitleWithDescription}
              onChange={(value) => setFormData({ ...formData, complianceTitleWithDescription: value })}
              formats={quillFormats}
              className="rich-text-editor"
            />
          </div>

          <div style={{ marginTop: '2rem' }}>
            <button type="submit" className="btn-primary">Save Settings</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Settings;
