import React from 'react';
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title fade-in-up">
              Transform Your Beauty
              <span className="gradient-text"> With Art</span>
            </h1>
            
            <p className="hero-subtitle fade-in-up">
              Professional makeup artist specializing in bridal, editorial, and special event makeup. 
              Creating stunning looks that enhance your natural beauty and make you feel confident.
            </p>
            
            <div className="hero-buttons fade-in-up">
              <button onClick={scrollToContact} className="btn btn-primary">
                Book Consultation
              </button>
              <button onClick={scrollToPortfolio} className="btn btn-outline">
                View Portfolio
              </button>
            </div>
            
            <div className="hero-social fade-in-up">
              <a href="https://www.instagram.com/sanikasovani_makeupartist/" className="social-link">
                <FaInstagram />
              </a>
              <a href="#" className="social-link">
                <FaFacebookF />
              </a>
              <a href="https://wa.me/917028528264" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaWhatsapp />
              </a>
            </div>
          </div>
          
          <div className="hero-image fade-in">
            <div className="image-container">
              <div className="image-placeholder">
                <div className="makeup-brushes"></div>
                <div className="beauty-elements"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;