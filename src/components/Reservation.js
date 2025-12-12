import React, { useState } from 'react';
import { Calendar, Clock, Users, Phone, Mail } from 'lucide-react';
import './Reservation.css';

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.date || !formData.time) {
      alert('Please fill in all required fields');
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        notes: '',
      });
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="reservation-container">
        <div className="success-message fade-in">
          <div className="success-icon">✓</div>
          <h2>Reservation Confirmed!</h2>
          <p>Thank you, {formData.name}!</p>
          <p>We've reserved a table for {formData.guests} guests on {formData.date} at {formData.time}</p>
          <p className="confirmation-hint">A confirmation email has been sent to {formData.email}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="reservation-container">
      <div className="reservation-content">
        <div className="reservation-header">
          <h1>Reserve a Table</h1>
          <p>Book your cozy spot at Alo Coffee</p>
        </div>

        <div className="reservation-layout">
          <div className="reservation-info">
            <div className="info-item">
              <Clock size={32} />
              <h3>Opening Hours</h3>
              <p>Monday - Friday: 7:00 AM - 9:00 PM</p>
              <p>Saturday - Sunday: 8:00 AM - 10:00 PM</p>
            </div>
            <div className="info-item">
              <Users size={32} />
              <h3>Group Sizes</h3>
              <p>We accommodate groups from 1 to 20 guests</p>
              <p>For larger groups, please call us directly</p>
            </div>
            <div className="info-item">
              <Phone size={32} />
              <h3>Contact Us</h3>
              <p>Phone: +1 (555) 123-4567</p>
              <p>Email: reservations@alocoffee.com</p>
            </div>
          </div>

          <form className="reservation-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 123-4567"
                  required
                />
              </div>
              <div className="form-group">
                <label>Number of Guests *</label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Time *</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Special Requests</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Any special requests or dietary requirements?"
                rows="4"
              />
            </div>

            <button type="submit" className="submit-btn">
              Reserve Table
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
