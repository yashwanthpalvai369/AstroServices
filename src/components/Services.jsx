import React from 'react';
import { ScrollText, Heart, BookOpen, UserCheck } from 'lucide-react';
import './Services.css';

const services = [
  {
    title: "జాతక నివేదికలు | Horoscope Reports",
    description: "Detailed, personalized astrological insights crafted with traditional wisdom and modern clarity.",
    icon: <ScrollText size={32} className="service-icon" />
  },
  {
    title: "వివాహ పొంతన | Marriage Matching",
    description: "Comprehensive compatibility analysis for couples seeking a harmonious future together.",
    icon: <Heart size={32} className="service-icon" />
  },
  {
    title: "శిశువు జాతక పుస్తకాలు | Baby Keepsake Books",
    description: "Beautifully bound newborn horoscope books, a premium gift to bless their life journey.",
    icon: <BookOpen size={32} className="service-icon" />
  },
  {
    title: "జ్యోతిష్య సలహాలు | Consultation Assistance",
    description: "Guided spiritual advice and astrological reading assistance tailored to your life's path.",
    icon: <UserCheck size={32} className="service-icon" />
  }
];

const Services = () => {
  return (
    <section className="section section-bg-beige">
      <div className="container">
        <div className="text-center services-header">
          <span className="section-eyebrow">మా సేవలు <span style={{ opacity: 0.5, margin: '0 8px' }}>|</span> Our Offerings</span>
          <h2>ఆధ్యాత్మిక మార్గదర్శకత్వం <br /> Spiritual Guidance</h2>
          <p>
            We provide meticulously prepared reports in both English and Telugu.
            <br />
            <span style={{ fontSize: '0.9em', color: 'var(--color-text-muted)' }}>మేము ఇంగ్లీష్ మరియు తెలుగులో ఖచ్చితమైన జాతక నివేదికలను అందిస్తాము.</span>
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
