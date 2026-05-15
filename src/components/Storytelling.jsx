import React from 'react';
import './Storytelling.css';

const Storytelling = () => {
  return (
    <section className="section section-bg-navy storytelling-section">
      <div className="container">
        <div className="storytelling-container">
          <div className="storytelling-image">
             <div className="storytelling-image-placeholder">
               <div className="moon-phase"></div>
             </div>
          </div>
          <div className="storytelling-content">
            <span className="section-eyebrow eyebrow-gold">మా తత్వశాస్త్రం <span style={{ opacity: 0.5, margin: '0 8px' }}>|</span> Our Philosophy</span>
            <h2>జీవితంలోని అత్యంత ముఖ్యమైన క్షణాలను భద్రపరచడం <br /> Preserving Life's Most Meaningful Moments</h2>
            <p>
              We believe that the celestial alignment at the moment of birth or union holds profound meaning. It is a spiritual fingerprint that deserves to be documented with reverence and grace.
            </p>
            <p>
              Whether it is invoking blessings for a newborn or seeking harmony in a lifelong partnership, our personalized reports are designed to be emotional keepsakes. They are not mere predictions; they are traditional wisdom packaged in modern luxury, crafted to be cherished by your family for generations.
            </p>
            <p style={{ color: 'var(--color-gold)', marginTop: 'var(--spacing-md)' }}>
              మీ జీవితంలోని ప్రతి ముఖ్యమైన ఘట్టాన్ని సంప్రదాయబద్ధంగా మరియు అత్యంత అందంగా భద్రపరచడమే మా లక్ష్యం.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Storytelling;
