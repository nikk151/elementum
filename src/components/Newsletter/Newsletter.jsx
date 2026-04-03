import React, { useState } from 'react';
import { useInView } from '../../hooks/useInView';
import './Newsletter.css';

const Newsletter = () => {
  const [ref, isVisible] = useInView();
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Subscribed with: ${email}`);
      setEmail('');
    }
  };

  return (
    <section className="newsletter-section">
      <div 
        ref={ref} 
        className={`container newsletter-container animate-on-scroll ${isVisible ? 'visible' : ''}`}
      >
        <div className="newsletter-content">
          <h2 className="newsletter-title">Subscribe to<br />our newsletter</h2>
          <div className="newsletter-subtitle-wrapper">
            <span className="newsletter-subtitle">To make your stay special and even more memorable</span>
          </div>
          
          <form className="newsletter-form" onSubmit={handleSubmit}>
             <button type="submit" className="subscribe-btn">Subscribe Now</button>
          </form>
        </div>
        
        {/* Decorative elements */}
        <div className="blob blob-purple"></div>
        <div className="blob blob-green"></div>
      </div>
    </section>
  );
};

export default Newsletter;
