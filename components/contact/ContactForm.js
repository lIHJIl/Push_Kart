'use client';

import { useState, useRef } from 'react';
import { useCart } from '@/context/CartContext';

export default function ContactForm() {
  const { showToast } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);

  const validate = () => {
    const newErrors = {};

    // Name
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    // Subject
    if (!formData.subject) {
      newErrors.subject = 'Please select a subject.';
    }

    // Message
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast('Please fix the errors below.', 'error');
      // Focus first invalid field
      const firstErrorField = Object.keys(newErrors)[0];
      const el = formRef.current?.querySelector(`[name="${firstErrorField}"]`);
      el?.focus();
      return;
    }

    // Success
    setErrors({});
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    showToast('✅ Message sent! We\'ll be in touch soon.', 'success');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="contact-form-card" id="contact-form">
      <h2 className="form-title">Send us a Message</h2>

      {submitted && (
        <div className="form-success-toast" role="status">
          <span className="material-symbols-outlined">check_circle</span>
          <p>Message sent! We&apos;ll get back to you within 2 hours.</p>
        </div>
      )}

      <form className="contact-form" onSubmit={handleSubmit} ref={formRef} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contact-name" className="form-label">FULL NAME</label>
            <input
              type="text"
              id="contact-name"
              name="name"
              placeholder="Jane Doe"
              className={`form-input ${errors.name ? 'input-error' : ''}`}
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="contact-email" className="form-label">EMAIL ADDRESS</label>
            <input
              type="email"
              id="contact-email"
              name="email"
              placeholder="jane@example.com"
              className={`form-input ${errors.email ? 'input-error' : ''}`}
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="field-error">{errors.email}</p>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="contact-subject" className="form-label">SUBJECT</label>
          <select
            id="contact-subject"
            name="subject"
            className={`form-select ${errors.subject ? 'input-error' : ''}`}
            value={formData.subject}
            onChange={handleChange}
          >
            <option value="" disabled>Select a topic...</option>
            <option value="order">Order Issue</option>
            <option value="product">Product Question</option>
            <option value="shipping">Shipping &amp; Delivery</option>
            <option value="returns">Returns &amp; Refunds</option>
            <option value="general">General Inquiry</option>
          </select>
          {errors.subject && <p className="field-error">{errors.subject}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="contact-message" className="form-label">YOUR MESSAGE</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="How can we help you today?"
            className={`form-textarea ${errors.message ? 'input-error' : ''}`}
            rows={6}
            value={formData.message}
            onChange={handleChange}
          />
          {errors.message && <p className="field-error">{errors.message}</p>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-urgency submit-btn">
            Send Message
            <span className="material-symbols-outlined">send</span>
          </button>
        </div>
      </form>
    </div>
  );
}
