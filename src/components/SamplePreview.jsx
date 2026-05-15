import React from 'react';
import './SamplePreview.css';

const SamplePreview = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="preview-container">
          <div className="preview-content">
            <span className="section-eyebrow">Exquisite Craftsmanship</span>
            <h2>Sample Reports & Keepsakes</h2>
            <p>
              Every document we create is treated as a piece of art. From the choice of premium paper to the elegant typography, our physical baby keepsake books and digital marriage matching reports reflect a deep respect for astrological traditions.
            </p>
            <p>
              Available in both <strong>English and Telugu</strong>, tailored perfectly for your family's preferences.
            </p>
            <button className="btn btn-secondary" style={{ marginTop: 'var(--spacing-sm)' }}>
              View Full Gallery
            </button>
          </div>
          <div className="preview-image-wrapper">
            {/* Using a placeholder gradient to represent a premium image mock */}
            <div className="premium-image-placeholder">
              <div className="placeholder-text">Premium Keepsake Mockup</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SamplePreview;
