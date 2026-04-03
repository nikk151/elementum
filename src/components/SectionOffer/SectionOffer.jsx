import React from 'react';
import { useInView } from '../../hooks/useInView';
import './SectionOffer.css';

const services = [
  { 
    id: 1, 
    subtitle: 'Office of multiple\ninterest content',
    title: 'Colaborative & partnership' 
  },
  { 
    id: 2, 
    subtitle: 'The hanger US Air force\ndigital experimental',
    title: 'We talk about our weight' 
  },
  { 
    id: 3, 
    subtitle: 'Delta faucet content,\nsocial, digital',
    title: 'Piloting digital confidence' 
  }
];

const SectionOffer = () => {
  const [ref, isVisible] = useInView();

  return (
    <section className="offer-section" id="services">
      <svg className="decor-red-curve" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 200 Q20 50, 200 0" stroke="#FF5E5E" strokeWidth="3" fill="none" />
      </svg>
      
      <div 
        ref={ref} 
        className={`container offer-container animate-on-scroll ${isVisible ? 'visible' : ''}`}
      >
        <div className="offer-header">
          <h2 className="offer-title">
            <div className="offer-title-line1">
              What we <span className="blob-mint">can</span>
            </div>
            <div className="offer-title-line2">
              <span className="offer-highlight-yellow">offer
                <svg className="offer-scribble" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0,15 Q50,5 100,10" stroke="#F6D167" strokeWidth="4" fill="none" />
                  <path d="M10,20 Q50,15 90,15" stroke="#F6D167" strokeWidth="2" fill="none" />
                </svg>
              </span> you!
            </div>
          </h2>
        </div>
        
        <div className="offer-services-wrapper">
          <ul className="services-list">
            <div className="services-divider"></div>
            {services.map((service, index) => (
              <React.Fragment key={service.id}>
                <li className="service-item" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="service-left">
                    {service.subtitle.split('\n').map((line, i) => (
                      <span key={i} className="service-subtitle-line">{line}</span>
                    ))}
                  </div>
                  <div className="service-center">
                    <span className="service-title">{service.title}</span>
                  </div>
                  <div className="service-right">
                    <svg className="long-arrow" width="80" height="20" viewBox="0 0 80 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 10H78M78 10L70 2M78 10L70 18" stroke="#333" strokeWidth="1"/>
                    </svg>
                  </div>
                </li>
                <div className="services-divider"></div>
              </React.Fragment>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SectionOffer;
