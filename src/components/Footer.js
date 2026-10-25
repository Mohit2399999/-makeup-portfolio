import React from 'react';
import { FaInstagram, FaFacebookF, FaTwitter, FaHeart, FaPhone, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <h3 className="gradient-text">sanika</h3>
              <p className="tagline">Makeup Artist</p>
            </div>
            <p className="footer-description">
              Creating stunning makeup looks that enhance your natural beauty and boost your confidence. 
              Specializing in bridal, editorial, and special event makeup.
            </p>
            <div className="footer-social">
              <a href="https://www.instagram.com/sanikasovani_makeupartist/" className="social-link">
                <FaInstagram />
              </a>
              <a href="#" className="social-link">
                <FaFacebookF />
              </a>
              <a href="#" className="social-link">
                <FaTwitter />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home" onClick={() => scrollToSection('home')}>Home</a></li>
              <li><a href="#about" onClick={() => scrollToSection('about')}>About</a></li>
              <li><a href="#portfolio" onClick={() => scrollToSection('portfolio')}>Portfolio</a></li>
              <li><a href="#services" onClick={() => scrollToSection('services')}>Services</a></li>
              <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul className="footer-links">
              <li><a href="#services" onClick={() => scrollToSection('services')}>Bridal Makeup</a></li>
              <li><a href="#services" onClick={() => scrollToSection('services')}>Editorial & Fashion</a></li>
              <li><a href="#services" onClick={() => scrollToSection('services')}>Special Events</a></li>
              <li><a href="#services" onClick={() => scrollToSection('services')}>Everyday Glam</a></li>
              <li><a href="#services" onClick={() => scrollToSection('services')}>Makeup Lessons</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Get In Touch</h4>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <FaPhone />
                <span>+917058818550</span>
              </div>
              <div className="footer-contact-item">
                <FaEnvelope />
                <a href="mailto:mohitsuryawanshi2322@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>
                  <span>mohitsuryawanshi2322@gmail.com</span>
                </a>
              </div>
            </div>
            <div className="footer-cta">
              <button 
                className="btn btn-primary btn-sm" 
                onClick={() => scrollToSection('contact')}
              >
                Book Consultation
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Bella Rose Makeup Artist. All rights reserved.</p>
            <p className="footer-love">
              Made with <FaHeart className="heart-icon" /> for beautiful transformations
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;