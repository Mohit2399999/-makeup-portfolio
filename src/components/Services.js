import React from 'react';
import { FaCrown, FaCamera, FaStar, FaPalette, FaClock, FaHeart } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: <FaCrown />,
      title: 'Bridal Makeup',
      description: 'Complete bridal makeup package including trial session, wedding day application, and touch-up kit.',
      price: 'Starting at $250',
      features: ['Pre-wedding trial', 'Wedding day application', 'Touch-up kit', 'Lash application', '6-hour coverage'],
      popular: true
    },
    {
      id: 2,
      icon: <FaCamera />,
      title: 'Editorial & Fashion',
      description: 'Creative makeup for photoshoots, fashion shows, and editorial work with bold, artistic looks.',
      price: 'Starting at $180',
      features: ['Creative concepts', 'Photo-ready finish', 'Color correction', 'Artistic techniques', '4-hour session']
    },
    {
      id: 3,
      icon: <FaStar />,
      title: 'Special Events',
      description: 'Perfect makeup for parties, galas, proms, and other special occasions.',
      price: 'Starting at $120',
      features: ['Event consultation', 'Long-lasting formula', 'Professional application', 'Style matching', '2-hour session']
    },
    {
      id: 4,
      icon: <FaPalette />,
      title: 'Everyday Glam',
      description: 'Natural, everyday makeup that enhances your features for work or casual outings.',
      price: 'Starting at $80',
      features: ['Natural enhancement', 'Quick application', 'Day-long wear', 'Product recommendations', '1-hour session']
    },
    {
      id: 5,
      icon: <FaClock />,
      title: 'Makeup Lessons',
      description: 'Personal makeup lessons to learn techniques and application tips for your daily routine.',
      price: 'Starting at $150',
      features: ['One-on-one training', 'Personalized techniques', 'Product guidance', 'Practice session', '2-hour lesson']
    },
    {
      id: 6,
      icon: <FaHeart />,
      title: 'Group Sessions',
      description: 'Makeup services for bridal parties, group events, and special celebrations.',
      price: 'Starting at $90/person',
      features: ['Group discounts', 'Coordinated looks', 'Multiple artists', 'Flexible timing', 'On-location service']
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="services section-padding">
      <div className="container">
        <div className="section-header text-center mb-6">
          <h2 className="gradient-text">My Services</h2>
          <p>Professional makeup services tailored to your unique needs and style</p>
        </div>

        <div className="services-grid">
          {services.map(service => (
            <div key={service.id} className={`service-card ${service.popular ? 'popular' : ''} fade-in-up hover-scale`}>
              {service.popular && <div className="popular-badge">Most Popular</div>}
              
              <div className="service-icon">
                {service.icon}
              </div>
              
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
              
              <div className="service-price">{service.price}</div>
              
              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              
              <button className="btn btn-outline service-btn" onClick={scrollToContact}>
                Book Service
              </button>
            </div>
          ))}
        </div>

        <div className="services-cta text-center">
          <h3>Ready to Transform Your Look?</h3>
          <p>Contact me today to discuss your makeup needs and book your appointment</p>
          <button className="btn btn-primary" onClick={scrollToContact}>
            Get Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;