import { useState, useEffect } from 'react';
import { quotaRequestsAPI, settingsAPI, serviceTypesAPI, commoditiesAPI } from '../../services/api';
import '../../styles/components/ContactSection.css';

function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    mobile: '',
    serviceTypeId: '',
    commodityId: '',
    note: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [question, setQuestion] = useState('');
  const [serviceTypes, setServiceTypes] = useState([]);
  const [commodities, setCommodities] = useState([]);

  useEffect(() => {
    fetchQuestion();
    fetchServiceTypes();
    fetchCommodities();
  }, []);

  const fetchQuestion = async () => {
    try {
      const data = await settingsAPI.getAll();
      if (data && data.length > 0 && data[0].question) {
        setQuestion(data[0].question);
      }
    } catch (err) {
      console.error('Error fetching question:', err);
    }
  };

  const fetchServiceTypes = async () => {
    try {
      const data = await serviceTypesAPI.getAll();
      setServiceTypes(data);
    } catch (err) {
      console.error('Error fetching service types:', err);
    }
  };

  const fetchCommodities = async () => {
    try {
      const data = await commoditiesAPI.getAll();
      setCommodities(data);
    } catch (err) {
      console.error('Error fetching commodities:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form submission started');
    console.log('Form data:', formData);

    setSubmitting(true);
    setError(null);

    try {
      // Convert string IDs to numbers or null
      const submitData = {
        ...formData,
        serviceTypeId: formData.serviceTypeId ? parseInt(formData.serviceTypeId) : null,
        commodityId: formData.commodityId ? parseInt(formData.commodityId) : null
      };

      console.log('Submitting data:', submitData);
      const result = await quotaRequestsAPI.create(submitData);
      console.log('Submission successful:', result);

      setSuccess(true);
      setFormData({
        fullName: '',
        companyName: '',
        email: '',
        mobile: '',
        serviceTypeId: '',
        commodityId: '',
        note: ''
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error('Submission error:', err);
      const errorMessage = err.message || 'Failed to submit request. Please try again.';

      // Check if it's a network error
      if (err.message && err.message.includes('fetch')) {
        setError('Unable to connect to server. Please ensure the backend is running on http://localhost:8080');
      } else {
        setError(errorMessage);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-section__container">
        <h2 className="contact-section__title">Get in Touch with Ventura Trading</h2>
        <p className="contact-section__subtitle">
          Ready to engineer trust in your global trade operations? Contact our compliance
          experts today.
        </p>

        <div className="contact-section__grid">
          {question && (
            <div className="contact-section__info">
              <div className="contact-section__why-choose">
                <div
                  className="contact-section__question-content quill-content"
                  dangerouslySetInnerHTML={{ __html: question }}
                />
              </div>
            </div>
          )}

          <div className="contact-section__form-wrapper">
            <h3 className="contact-section__form-title">Connect with Ventura Trading</h3>
            <p className="contact-section__form-description">Compliance-First Global Trade</p>
            <p className="contact-section__form-description">Request quotes, compliance support, or OEM integration for your trade needs. Select your category and our team will respond with tailored documentation and execution plans.</p>

            {success && (
              <div className="contact-section__success">
                Thank you! Your quota request has been submitted successfully. We will contact you soon.
              </div>
            )}

            {error && (
              <div className="contact-section__error">
                {error}
              </div>
            )}

            <form className="contact-section__form" onSubmit={handleSubmit}>
              <div className="contact-section__form-row">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full name"
                  className="contact-section__input"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="companyName"
                  placeholder="Company name"
                  className="contact-section__input"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                />
              </div>

              <input
                type="email"
                name="email"
                placeholder="Email"
                className="contact-section__input"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="mobile"
                placeholder="Phone (optional)"
                className="contact-section__input"
                value={formData.mobile}
                onChange={handleChange}
              />

              <select
                name="serviceTypeId"
                className="contact-section__select"
                value={formData.serviceTypeId}
                onChange={handleChange}
              >
                <option value="">Select Service Type</option>
                {serviceTypes.map((serviceType) => (
                  <option key={serviceType.id} value={serviceType.id}>
                    {serviceType.name}
                  </option>
                ))}
              </select>

              <select
                name="commodityId"
                className="contact-section__select"
                value={formData.commodityId}
                onChange={handleChange}
              >
                <option value="">Select Commodity</option>
                {commodities.map((commodity) => (
                  <option key={commodity.id} value={commodity.id}>
                    {commodity.name}
                  </option>
                ))}
              </select>

              <textarea
                name="note"
                placeholder="Tell us more about your inquiry (quantities, destination, timelines, compliance needs)."
                rows="4"
                className="contact-section__textarea"
                value={formData.note}
                onChange={handleChange}
                required
              />

              <button
                type="submit"
                className="contact-section__submit-btn"
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : 'Request a Quote'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
