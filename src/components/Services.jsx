import React from 'react';
import { ScrollText, Heart, BookOpen, UserCheck } from 'lucide-react';
import './Services.css';

const services = [
  {
    title: "Horoscope Reports",
    description: "Detailed, personalized astrological insights crafted with traditional wisdom and modern clarity.",
    icon: <ScrollText size={32} className="service-icon" />
  },
  {
    title: "Marriage Matching",
    description: "Comprehensive compatibility analysis for couples seeking a harmonious future together.",
    icon: <Heart size={32} className="service-icon" />
  },
  {
    title: "Baby Keepsake Books",
    description: "Beautifully bound newborn horoscope books, a premium gift to bless their life journey.",
    icon: <BookOpen size={32} className="service-icon" />
  },
  {
    title: "Consultation Assistance",
    description: "Guided spiritual advice and astrological reading assistance tailored to your life's path.",
    icon: <UserCheck size={32} className="service-icon" />
  }
];

const Services = () => {
  return (
    <section className="section section-bg-beige">
      <div className="container">
        <div className="text-center services-header">
          <span className="section-eyebrow">Our Offerings</span>
          <h2>Spiritual Guidance & Documentation</h2>
          <p>We provide meticulously prepared reports in both English and Telugu.</p>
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
