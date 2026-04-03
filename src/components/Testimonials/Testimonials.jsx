import React from 'react';
import { useInView } from '../../hooks/useInView';
import './Testimonials.css';

const avatarImages = [
  "https://i.pravatar.cc/100?img=11", 
  "https://i.pravatar.cc/150?img=12", 
  "https://i.pravatar.cc/100?img=5",  
  "https://i.pravatar.cc/200?img=14", 
  "https://i.pravatar.cc/100?img=15", 
  "https://i.pravatar.cc/120?img=68", 
  "https://i.pravatar.cc/250?img=17", 
  "https://i.pravatar.cc/150?img=18" 
];

const Testimonials = () => {
  const [ref, isVisible] = useInView();

  return (
    <section className="testimonials-section">
      <div 
        ref={ref} 
        className={`container testimonials-container animate-on-scroll ${isVisible ? 'visible' : ''}`}
      >
        <div className="testimonials-header">
          <h2 className="testimonials-title">
            <div className="testimonials-title-line1">
              <span className="blob-mint-small">What</span> our customer
            </div>
            <div className="testimonials-title-line2">
              says <span className="highlight-yellow-underline">About Us</span>
              <svg className="about-scribble" viewBox="0 0 100 20" preserveAspectRatio="none">
                 <path d="M0,15 Q50,5 100,10" stroke="#F6D167" strokeWidth="4" fill="none" />
                 <path d="M10,20 Q50,15 90,15" stroke="#F6D167" strokeWidth="2" fill="none" />
              </svg>
            </div>
          </h2>
        </div>
        
        <div className="testimonials-content">
          <div className="testimonial-card">
            <span className="quote-mark quote-top">“</span>
            <p className="testimonial-text">
              Elementum delivered the site with inthe timeline as they requested. Inthe end, the client found a 50% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable
            </p>
            <span className="quote-mark quote-bottom">”</span>
          </div>
          
          <div className="floating-avatars">
            {avatarImages.map((src, index) => (
              <div key={index} className={`testimonial-avatar t-avatar-${index + 1}`}>
                <img src={src} alt={`Customer avatar ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
