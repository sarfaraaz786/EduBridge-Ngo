// pages/Contact.js - Contact Us page with a working form connected to the backend
import React, { useState } from 'react';
import { submitContactForm } from '../api';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: '', error: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: '', error: '' });

    try {
      const result = await submitContactForm(formData);
      setStatus({ loading: false, success: result.message, error: '' });
      setFormData({ name: '', email: '', message: '' }); // reset form
    } catch (err) {
      setStatus({ loading: false, success: '', error: err.message });
    }
  };

  return (
    <div className="page">
      <section className="page-header">
        <h1>Contact Us</h1>
        <p>Have a question, want to volunteer, or interested in partnering with us? Reach out!</p>
      </section>

      <section className="section-block contact-section">
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>📍 New Delhi, India</p>
          <p>📧 hello@edubridge.org</p>
          <p>📞 +91 98765 43210</p>
          <p>🕒 Mon - Fri, 9:00 AM - 6:00 PM</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            required
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            placeholder="How can we help you?"
            required
          />

          <button type="submit" className="btn btn-primary" disabled={status.loading}>
            {status.loading ? 'Sending...' : 'Send Message'}
          </button>

          {status.success && <p className="form-success">{status.success}</p>}
          {status.error && <p className="form-error">{status.error}</p>}
        </form>
      </section>
    </div>
  );
}

export default Contact;
