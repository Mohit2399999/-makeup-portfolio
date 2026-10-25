import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaInstagram, FaFacebookF, FaWhatsapp, FaClock } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Format WhatsApp booking details
    const formattedDate = formData.date || 'To be decided';
    const message = 
`✨ *NEW MAKEUP BOOKING REQUEST* ✨

👤 *Client Name:* ${formData.name}
📞 *Phone:* ${formData.phone || 'Not provided'}
📧 *Email:* ${formData.email || 'Not provided'}
💄 *Service:* ${formData.service || 'Consultation'}
📅 *Preferred Date:* ${formattedDate}
📝 *Notes:* ${formData.message || 'None'}

Please confirm my booking slot. Thank you!`;

    const whatsappUrl = `https://wa.me/917058818550?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitMessage('Thank you! Opening WhatsApp with your booking details...');
      
      // Open WhatsApp
      window.open(whatsappUrl, '_blank');
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        date: '',
        message: ''
      });
      
      // Clear message after 6 seconds
      setTimeout(() => setSubmitMessage(''), 6000);
    }, 600);
  };

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: 'Phone',
      content: '+917058818550',
      link: 'tel:+917058818550'
    },
    {
      icon: <FaEnvelope />,
      title: 'Email',
      content: 'mohitsuryawanshi2322@gmail.com',
      link: 'mailto:mohitsuryawanshi2322@gmail.com'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Location',
      content: 'Nagpur, Maharashtra, INDIA',
      link: '#'
    },
    {
      icon: <FaClock />,
      title: 'Hours',
      content: 'Mon-Sat: 9AM-7PM',
      link: '#'
    }
  ];

  return (
    <section id="contact" className="contact section-padding">
      <div className="container">
        <div className="section-header text-center mb-6">
          <h2 className="gradient-text">Get In Touch</h2>
          <p>Ready to book your makeup session? Let's create something beautiful together!</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p className="contact-intro">
              I'd love to hear from you! Whether you're planning a wedding, photoshoot, 
              or special event, let's discuss how I can help you look and feel amazing.
            </p>

            <div className="contact-details">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-item">
                  <div className="contact-icon">{info.icon}</div>
                  <div className="contact-text">
                    <h4>{info.title}</h4>
                    {info.link !== '#' ? (
                      <a href={info.link}>{info.content}</a>
                    ) : (
                      <span>{info.content}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="social-links">
              <h4>Follow Me</h4>
              <div className="social-icons">
                <a href="https://www.instagram.com/sanikasovani_makeupartist/" className="social-icon">
                  <FaInstagram />
                </a>
                <a href="#" className="social-icon">
                  <FaFacebookF />
                </a>
                <a href="https://wa.me/917058818550" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <FaWhatsapp />
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Book Your Session</h3>
              
              {submitMessage && (
                <div className="success-message">
                  {submitMessage}
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service Type *</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="bridal">Bridal Makeup</option>
                    <option value="editorial">Editorial & Fashion</option>
                    <option value="special">Special Events</option>
                    <option value="everyday">Everyday Glam</option>
                    <option value="lessons">Makeup Lessons</option>
                    <option value="group">Group Sessions</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="date">Preferred Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Additional Details</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Tell me about your event, style preferences, or any questions you have..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary submit-btn"
                disabled={isSubmitting}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem' }}
              >
                {isSubmitting ? (
                  <span className="loading"></span>
                ) : (
                  <>
                    <FaWhatsapp style={{ fontSize: '1.25rem' }} />
                    <span>Send Booking via WhatsApp</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;