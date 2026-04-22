'use client';

import { useState } from 'react';
import styles from './QuotationForm.module.css';

export default function QuotationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Camera',
    message: ''
  });
  
  const [status, setStatus] = useState({ loading: false, type: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, type: '', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          loading: false,
          type: 'success',
          message: 'Your quotation request has been sent successfully. We will get back to you shortly!'
        });
        setFormData({ name: '', email: '', phone: '', service: 'Camera', message: '' });
      } else {
        setStatus({
          loading: false,
          type: 'error',
          message: data.error || 'Something went wrong. Please try again.'
        });
      }
    } catch (error) {
      setStatus({
        loading: false,
        type: 'error',
        message: 'Network error. Please try again later.'
      });
    }
  };

  return (
    <div className={styles.formContainer}>
      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className={styles.input}
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className={styles.input}
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="phone" className={styles.label}>Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            className={styles.input}
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="service" className={styles.label}>Service Required</label>
          <select
            id="service"
            name="service"
            className={styles.select}
            value={formData.service}
            onChange={handleChange}
          >
            <option value="Camera">Camera Installation</option>
            <option value="Spares">Computer Spares</option>
            <option value="Procurement">IT Procurement</option>
            <option value="Assembly">New Computer Assembly</option>
            <option value="Resale">System Resale</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="message" className={styles.label}>Requirements / Message</label>
          <textarea
            id="message"
            name="message"
            required
            className={styles.textarea}
            value={formData.message}
            onChange={handleChange}
            placeholder="Please detail your requirements..."
          ></textarea>
        </div>

        <button type="submit" className={styles.submitBtn} disabled={status.loading}>
          {status.loading ? 'Sending Request...' : 'Get Quotation'}
        </button>

        {status.message && (
          <div className={`${styles.message} ${status.type === 'success' ? styles.success : styles.error}`}>
            {status.message}
          </div>
        )}
      </form>
    </div>
  );
}
