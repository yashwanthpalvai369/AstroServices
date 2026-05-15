import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    quote: "The newborn horoscope book was the most beautiful gift we received. It feels so premium and the insights are written with such grace.",
    author: "Priya V.",
    role: "New Mother"
  },
  {
    quote: "We ordered the marriage matching report in Telugu. The depth of analysis and the elegant presentation gave our families immense confidence.",
    author: "Karthik & Sneha",
    role: "Engaged Couple"
  }
];

const Testimonials = () => {
  return (
    <section className="section section-bg-beige">
      <div className="container">
        <div className="text-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
          <span className="section-eyebrow">నమ్మకమైన మాటలు <span style={{ opacity: 0.5, margin: '0 8px' }}>|</span> Words of Trust</span>
          <h2>నమ్మకమైన అనుభవాలు <br /> Trusted Experiences</h2>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--color-gold)" color="var(--color-gold)" />
                ))}
              </div>
              <p className="quote">"{testimonial.quote}"</p>
              <div className="author-info">
                <span className="author-name">{testimonial.author}</span>
                <span className="author-role">{testimonial.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
