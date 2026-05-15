import React from 'react';
import { MessageCircle, PhoneCall, ScrollText } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section section-bg-navy">
      <div className="container hero-container animate-fade-in">
        <div className="hero-content">
          <span className="hero-eyebrow">
            మీ వ్యక్తిగత జాతక నివేదికలు <span style={{ opacity: 0.5, margin: '0 8px' }}>|</span> Premium Astrological Services
          </span>
          <h1 className="hero-title">
            Personalized Spiritual Reports & Meaningful Keepsakes
          </h1>
          <p className="hero-subtitle">
            Beautifully crafted horoscope books, compatibility reports, and spiritual documentation for life’s most meaningful moments.
            <br /><br />
            <span style={{ fontSize: '0.9em', opacity: 0.9, fontWeight: 400 }}>జీవితంలోని అత్యంత ముఖ్యమైన క్షణాల కోసం అందంగా రూపొందించబడిన జాతక పుస్తకాలు మరియు వివాహ పొంతన నివేదికలు.</span>
          </p>
          
          <div className="hero-cta-group">
            <div className="dual-btn-group">
              <a href="#horoscope-form" className="btn btn-primary">
                <ScrollText size={20} />
                Get my Horoscope
              </a>
              <a href="#horoscope-form" className="btn btn-primary">
                <ScrollText size={20} />
                నా జాతకం పొందండి
              </a>
            </div>
            
            <div className="secondary-cta-group">
            <button className="btn btn-gold">
              <MessageCircle size={20} />
              WhatsApp Inquiry
            </button>
            <button className="btn btn-secondary" style={{ borderColor: 'var(--color-cream)', color: 'var(--color-cream)' }}>
              <PhoneCall size={20} />
              Call Now
            </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
