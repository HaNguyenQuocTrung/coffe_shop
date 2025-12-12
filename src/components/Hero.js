import React from 'react';
import { ArrowRight, MapPin, Clock, Phone } from 'lucide-react';
import './Hero.css';

export default function Hero({ setActiveSection }) {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1 className="hero-title fade-in">Welcome to Alo Coffee</h1>
        <p className="hero-subtitle fade-in">
          Discover your perfect cup in a warm, cozy atmosphere
        </p>
        <button
          className="hero-cta fade-in"
          onClick={() => setActiveSection('menu')}
        >
          Explore Menu <ArrowRight size={20} />
        </button>
      </div>

      <div className="hero-image">
        <div className="coffee-cup-illustration">
          ☕
        </div>
      </div>

      <div className="info-cards">
        <div className="info-card slide-in-left">
          <MapPin size={28} />
          <h3>Location</h3>
          <p>123 Coffee Street<br />Downtown District</p>
        </div>
        <div className="info-card slide-in-left" style={{ animationDelay: '0.1s' }}>
          <Clock size={28} />
          <h3>Hours</h3>
          <p>Mon-Fri: 7AM - 9PM<br />Sat-Sun: 8AM - 10PM</p>
        </div>
        <div className="info-card slide-in-left" style={{ animationDelay: '0.2s' }}>
          <Phone size={28} />
          <h3>Contact</h3>
          <p>+1 (555) 123-4567<br />hello@alocoffee.com</p>
        </div>
      </div>
    </div>
  );
}
