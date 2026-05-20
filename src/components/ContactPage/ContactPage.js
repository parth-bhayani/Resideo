import React, { useState } from 'react';
import './ContactPage.css';
import { submitInquiry } from '../../services/api';

const offices = [
  {
    city: 'San Francisco',
    address: '90 Fifth Avenue, 3rd Floor',
    region: 'San Francisco, CA 1980',
    phone: '(123) 789-7390',
    email: 'office-sf@resideo.com',
    mapQuery: 'San+Francisco',
  },
  {
    city: 'New York',
    address: '90 Fifth Avenue, 3rd Floor',
    region: 'New York, NY 1980',
    phone: '(123) 789-7390',
    email: 'office-ny@resideo.com',
    mapQuery: 'New+York',
  },
  {
    city: 'Los Angeles',
    address: '90 Fifth Avenue, 3rd Floor',
    region: 'Los Angeles, CA 1980',
    phone: '(123) 789-7390',
    email: 'office-la@resideo.com',
    mapQuery: 'Los+Angeles',
  },
];

const ContactPage = () => {
  const [selectedCity, setSelectedCity] = useState('San Francisco');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    phone: '',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentOffice = offices.find((o) => o.city === selectedCity) || offices[0];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitInquiry({
        name: formData.name,
        email: formData.email,
        property: formData.subject || "General Inquiry",
        message: formData.message,
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', phone: '', message: '' });
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      alert('Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-page">
      {/* ── Header ── */}
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>Say hello. Tell us how we can guide you.</p>
      </div>

      {/* ── Banner / Offices ── */}
      <div className="contact-banner">
        <div className="banner-overlay"></div>
        <div className="offices-card">
          <h2>Our Offices</h2>

          <div className="office-grid">
            {offices.map((office) => (
              <div className="office-item" key={office.city}>
                <h4>{office.city}</h4>
                <p>{office.address}</p>
                <p>{office.region}</p>
                <p className="office-phone">{office.phone}</p>
                <p className="office-email">{office.email}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom: Form + Map ── */}
      <div className="contact-bottom">
        {/* Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Us A Message</h2>

          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
            >
              <option value="">What is this regarding?</option>
              <option value="buying">Buying a Property</option>
              <option value="selling">Selling a Property</option>
              <option value="renting">Renting</option>
              <option value="general">General Inquiry</option>
            </select>
            <input
              type="text"
              name="phone"
              placeholder="Phone (optional)"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <textarea
            name="message"
            placeholder="Message"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit" className="send-btn" disabled={submitting}>
            {submitting ? 'SENDING...' : 'SEND MESSAGE'}
          </button>
          {submitted && (
            <p style={{ marginTop: '14px', color: '#2e7d32', fontWeight: 600, fontSize: '0.9rem' }}>
              ✓ Message sent! We'll get back to you soon.
            </p>
          )}
        </form>

        {/* Map */}
        <div className="contact-map">
          <div className="map-header">
            <h2>Our Locations</h2>
            <select
              className="location-select"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
            >
              {offices.map((o) => (
                <option key={o.city} value={o.city}>{o.city}</option>
              ))}
            </select>
          </div>

          <iframe
            title="office-location"
            src={`https://maps.google.com/maps?q=${currentOffice.mapQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;