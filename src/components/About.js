import React from 'react';
import { FaAward, FaUsers, FaHeart, FaClock } from 'react-icons/fa';
import './About.css';

const About = () => {
  const stats = [
    { icon: <FaUsers />, number: '500+', label: 'Happy Clients' },
    { icon: <FaAward />, number: '5+', label: 'Years Experience' },
    { icon: <FaHeart />, number: '200+', label: 'Bridal Looks' },
    { icon: <FaClock />, number: '1000+', label: 'Hours of Artistry' }
  ];

  return (
    <section id="about" className="about section-padding">
      <div className="container">
        <div className="about-content">
          <div className="about-image">
            <div className="image-container">
              <img src="/images/profile.jpg" alt="Sanika - Makeup Artist" className="profile-image" />
              <div className="experience-badge">
                <span>5+ Years</span>
                <small>Experience</small>
              </div>
            </div>
          </div>
          
          <div className="about-text">
            <h2 className="gradient-text">About Bella Rose</h2>
            <p className="lead">
              Passionate makeup artist with over 5 years of experience creating stunning looks 
              that enhance natural beauty and boost confidence.
            </p>
            
            <p>
              I specialize in bridal makeup, editorial shoots, and special events. My approach 
              combines technical expertise with an artistic eye to create looks that are both 
              beautiful and long-lasting. I believe makeup should enhance your unique features 
              and make you feel like the best version of yourself.
            </p>
            
            <p>
              Certified in advanced makeup techniques and constantly updating my skills with 
              the latest trends and products. I work with premium, high-quality cosmetics to 
              ensure flawless results that photograph beautifully and last throughout your special day.
            </p>
            
            <div className="about-features">
              <div className="feature">
                <h4>Bridal Specialist</h4>
                <p>Creating timeless bridal looks that photograph beautifully</p>
              </div>
              <div className="feature">
                <h4>Editorial Expert</h4>
                <p>Bold, creative looks for fashion and beauty shoots</p>
              </div>
              <div className="feature">
                <h4>Event Ready</h4>
                <p>Perfect makeup for any special occasion or celebration</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="stats-section">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item fade-in-up">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;