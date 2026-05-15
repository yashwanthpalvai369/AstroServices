import React from 'react';
import { MessageCircle, PhoneCall, Mail } from 'lucide-react';
import './AboutContact.css';

const AboutContact = () => {
  return (
    <section className="section about-contact-section">
      <div className="container">
        <div className="ac-container">
          
          <div className="about-block">
            <span className="section-eyebrow">మా గురించి <span style={{ opacity: 0.5, margin: '0 8px' }}>|</span> About Us</span>
            <h2>ఆధ్యాత్మిక వారసత్వం <br /> A Heritage of Heavenly Guidance</h2>
            <p className="about-desc">
              We are a personalized spiritual documentation and keepsake brand dedicated to preserving meaningful life moments through astrology and traditional wisdom. Every chart is calculated with precision, and every report is designed with love to provide clarity, comfort, and a premium gifting experience.
            </p>
          </div>

          <div className="contact-block">
            <div className="contact-card" id="horoscope-form">
              <h3>జాతకం అభ్యర్థించండి <br /> Request Your Horoscope</h3>
              <p>
                Fill out the details below, or reach out directly for consultation assistance.
                <br />
                <span style={{ fontSize: '0.9em', color: 'var(--color-text-muted)' }}>కింది వివరాలను పూరించండి లేదా జ్యోతిష్య సలహాల కోసం నేరుగా మమ్మల్ని సంప్రదించండి.</span>
              </p>
              
              <div className="contact-links">
                <a href="#" className="contact-link whatsapp">
                  <MessageCircle size={24} />
                  <div>
                    <strong>WhatsApp Us</strong>
                    <span>Quick responses for inquiries</span>
                  </div>
                </a>
                
                <a href="#" className="contact-link phone">
                  <PhoneCall size={24} />
                  <div>
                    <strong>Call Us directly</strong>
                    <span>Speak with our team</span>
                  </div>
                </a>

                <div className="contact-divider">or</div>

                <form className="inquiry-form" onSubmit={(e) => e.preventDefault()}>
                  <input type="text" placeholder="Full Name" required className="form-input" />
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <select required className="form-input" defaultValue="">
                      <option value="" disabled>Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                    <select required className="form-input" defaultValue="">
                      <option value="" disabled>Language</option>
                      <option value="english">English</option>
                      <option value="telugu">Telugu</option>
                    </select>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <input type="date" required className="form-input" title="Date of Birth" />
                    <input type="time" required className="form-input" title="Time of Birth" />
                  </div>

                  <input type="text" placeholder="Place of Birth (City, State)" required className="form-input" />
                  <input type="email" placeholder="Email Address / Phone" required className="form-input" />
                  
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
                    Request Horoscope &nbsp;|&nbsp; జాతకం అభ్యర్థించండి
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutContact;
