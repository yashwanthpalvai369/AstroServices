import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import SamplePreview from './components/SamplePreview';
import Storytelling from './components/Storytelling';
import Testimonials from './components/Testimonials';
import AboutContact from './components/AboutContact';

function App() {
  return (
    <div className="main-content">
      <Hero />
      <Services />
      <SamplePreview />
      <Storytelling />
      <Testimonials />
      <AboutContact />
      
      <footer className="section-bg-navy" style={{ padding: 'var(--spacing-md) 0', textAlign: 'center' }}>
        <div className="container">
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(253, 251, 247, 0.7)' }}>
            © {new Date().getFullYear()} Premium Astrology Services. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
