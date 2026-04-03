import React from 'react';
import { useInView } from '../../hooks/useInView';
import './Hero.css';

const teamImages = [
  "https://i.pravatar.cc/200?img=11", 
  "https://i.pravatar.cc/200?img=12", 
  "https://i.pravatar.cc/200?img=5",  
  "https://i.pravatar.cc/200?img=14", 
  "https://i.pravatar.cc/200?img=15", 
  "https://i.pravatar.cc/200?img=16", 
  "https://i.pravatar.cc/200?img=17", 
  "https://i.pravatar.cc/200?img=18" 
];

const Hero = () => {
  const [ref, isVisible] = useInView();

  return (
    <section className="hero" id="home">
      {/* Decorative blobs on the edges */}
      <div className="decor-purple-shape"></div>
      <svg className="decor-squiggly" viewBox="0 0 100 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M100 10 C60 50, 40 100, 80 150 C120 200, 60 250, 0 300" stroke="#FF5E5E" strokeWidth="4" />
        <path d="M90 30 C50 70, 30 120, 70 170 C110 220, 50 270, -10 320" stroke="#000" strokeWidth="4" />
      </svg>

      <div 
        ref={ref} 
        className={`container hero-container animate-on-scroll ${isVisible ? 'visible' : ''}`}
      >
        <h1 className="hero-title">
          <div className="title-line title-line-1">
            <span>The thinkers and</span>
            <svg className="scribble-line" viewBox="0 0 400 20" preserveAspectRatio="none">
              <path d="M0,10 Q200,-5 400,10" stroke="#F6D167" strokeWidth="4" fill="none" />
              <path d="M20,16 Q200,5 380,16" stroke="#F6D167" strokeWidth="2" fill="none" />
            </svg>
          </div>
          <div className="title-line title-line-2">
            <span>doers were </span>
            <span className="blob-changing">changing</span>
          </div>
          <div className="title-line title-line-3">
            <span>the <span className="blob-status">status</span> Quo with</span>
          </div>
        </h1>

        <p className="hero-subtitle">
          We are a team of strategists, designers communicators, researchers. Togeather, <br />
          we belive that progress only hghappens when you refuse to play things safe.
        </p>
        
        <div className="hero-avatars">
          {teamImages.map((src, index) => (
            <div 
              key={index} 
              className={`avatar avatar-${index + 1}`}
            >
              <img src={src} alt={`Team member ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
