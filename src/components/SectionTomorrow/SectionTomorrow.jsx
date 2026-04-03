import React from 'react';
import { useInView } from '../../hooks/useInView';
import './SectionTomorrow.css';

const SectionTomorrow = () => {
  const [ref, isVisible] = useInView();

  return (
    <section className="tomorrow-section">
      <div 
        ref={ref} 
        className={`container tomorrow-container animate-on-scroll ${isVisible ? 'visible' : ''}`}
      >
        <div className="tomorrow-content">
          <h2 className="tomorrow-title">
            <span className="tomorrow-highlight">Tomorrow</span> should
            <br />
            be better than today
          </h2>
          <p className="tomorrow-subtitle">
            Together, we believe that progress only happens when you refuse to play things safe. We bring together a diverse range of talents.
          </p>
          <a href="#more" className="read-more-link">
            Read more 
            <svg width="40" height="12" viewBox="0 0 40 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 6H38M38 6L33 1M38 6L33 11" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </a>
        </div>
        
        <div className="tomorrow-image-wrapper">
          <div className="tomorrow-blob-bg"></div>
          <div className="tomorrow-image-circle">
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=600&fit=crop" 
              alt="Team collaborating" 
            />
          </div>
          <div className="tomorrow-red-triangle"></div>
        </div>
      </div>
      
      <div className="container progress-container">
        <div className="progress-image-wrapper">
          <div className="progress-image-circle">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop" 
              alt="Progress happens here" 
            />
          </div>
          <div className="progress-red-triangle"></div>
        </div>
        
        <div className="progress-content">
          <h2 className="progress-title">
            See how we can <br />
            help you progress
          </h2>
          <p className="progress-subtitle">
            We blend human insights and business truths to define digital solutions that progress businesses. Together, we blend human traits.
          </p>
          <a href="#more" className="read-more-link">
            Read more 
            <svg width="40" height="12" viewBox="0 0 40 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 6H38M38 6L33 1M38 6L33 11" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </a>
        </div>
      </div>
      
      {/* Decorative curvy line in background */}
      <svg className="curvy-line" viewBox="0 0 1000 200" preserveAspectRatio="none">
        <path d="M0,100 C200,200 400,0 600,100 C800,200 1000,0 1000,100" stroke="var(--color-pink)" strokeWidth="2" fill="none" strokeDasharray="5,5" />
      </svg>
    </section>
  );
};

export default SectionTomorrow;
