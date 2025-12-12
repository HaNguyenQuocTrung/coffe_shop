import React from 'react';
import { Coffee, MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-logo">
            <Coffee size={28} />
            <span>Alo Coffee</span>
          </div>
          <p>Crafting the perfect cup of coffee in a warm, welcoming atmosphere.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#order">Order Online</a></li>
            <li><a href="#reserve">Reserve Table</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Info</h3>
          <div className="contact-item">
            <MapPin size={18} />
            <span>123 Coffee Street, Downtown District</span>
          </div>
          <div className="contact-item">
            <Phone size={18} />
            <span>+1 (555) 123-4567</span>
          </div>
          <div className="contact-item">
            <Mail size={18} />
            <span>hello@alocoffee.com</span>
          </div>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#facebook" className="social-link" title="Facebook">
              <Facebook size={20} />
            </a>
            <a href="#instagram" className="social-link" title="Instagram">
              <Instagram size={20} />
            </a>
            <a href="#twitter" className="social-link" title="Twitter">
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Alo Coffee. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
