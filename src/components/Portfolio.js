import React, { useState } from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Portfolio.css';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = [
    { id: 'all', name: 'All Work' },
    { id: 'bridal', name: 'Bridal' },
    { id: 'editorial', name: 'Editorial' },
    { id: 'special', name: 'Special Events' },
    { id: 'everyday', name: 'Everyday Glam' }
  ];

  const portfolioItems = [
    { id: 1, category: 'bridal', title: 'Classic Bridal Elegance', description: 'Timeless bridal makeup with soft pink tones', image: '/images/portfolio/bridal1.jpg', position: 'center top' },
    { id: 2, category: 'editorial', title: 'Bold Editorial Look', description: 'Dramatic editorial makeup for fashion shoot', image: '/images/portfolio/editorial1.jpg', position: 'center center' },
    { id: 3, category: 'special', title: 'Red Carpet Glam', description: 'Sophisticated evening makeup for special events', image: '/images/portfolio/special1.jpg', position: 'center center' },
    { id: 4, category: 'bridal', title: 'Natural Bridal Glow', description: 'Natural, glowing bridal makeup', image: '/images/portfolio/bridal2.jpg', position: 'center top' },
    { id: 5, category: 'everyday', title: 'Everyday Elegance', description: 'Perfect everyday makeup for any occasion', image: '/images/portfolio/everyday1.jpg', position: 'center center' },
    { id: 6, category: 'editorial', title: 'Creative Color Play', description: 'Creative editorial look with bold colors', image: '/images/portfolio/editorial2.jpg', position: 'center top' },
    { id: 7, category: 'special', title: 'Anniversary Celebration', description: 'Romantic makeup for anniversary dinner', image: '/images/portfolio/special2.jpg', position: 'center center' },
    { id: 8, category: 'bridal', title: 'Vintage Bridal Style', description: 'Vintage-inspired bridal makeup', image: '/images/portfolio/bridal3.jpg', position: 'center 20%' },
    { id: 9, category: 'everyday', title: 'Office to Evening', description: 'Versatile makeup that transitions beautifully', image: '/images/portfolio/everyday2.jpg', position: 'center center' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setSelectedImage(filteredItems[index]);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentImageIndex + 1) % filteredItems.length;
    setCurrentImageIndex(nextIndex);
    setSelectedImage(filteredItems[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = currentImageIndex === 0 ? filteredItems.length - 1 : currentImageIndex - 1;
    setCurrentImageIndex(prevIndex);
    setSelectedImage(filteredItems[prevIndex]);
  };

  return (
    <section id="portfolio" className="portfolio section-padding">
      <div className="container">
        <div className="section-header text-center mb-6">
          <h2 className="gradient-text">My Portfolio</h2>
          <p>A collection of my finest makeup artistry work</p>
        </div>

        <div className="portfolio-filters mb-4">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id} 
              className="portfolio-item hover-scale fade-in-up"
              onClick={() => openLightbox(index)}
            >
              <div className="portfolio-image">
                <img src={item.image} alt={item.title} style={{ objectPosition: item.position || 'center top' }} />
                <div className="portfolio-overlay">
                  <div className="portfolio-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span className="category-tag">{item.category}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="lightbox" onClick={closeLightbox}>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button className="lightbox-close" onClick={closeLightbox}>
                <FaTimes />
              </button>
              
              <button className="lightbox-nav lightbox-prev" onClick={prevImage}>
                <FaChevronLeft />
              </button>
              
              <div className="lightbox-image">
                <img src={selectedImage.image} alt={selectedImage.title} />
              </div>
              
              <button className="lightbox-nav lightbox-next" onClick={nextImage}>
                <FaChevronRight />
              </button>
              
              <div className="lightbox-info">
                <h3>{selectedImage.title}</h3>
                <p>{selectedImage.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;