import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/common/Header/Header';
import Footer from '../../components/common/Footer/Footer';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  const deals = [
    {
      id: 1,
      image: '/images/pure-veg.jpg',
      title: 'Pure Veg Thali',
      restaurant: 'Udupi Palace',
      location: 'Electronic City',
      address: '2nd Floor, Silicon Valley Mall, Electronic City, Bangalore',
      price: 299,
      originalPrice: 599
    },
    {
      id: 2,
      image: '/images/happy-hour.jpg',
      title: 'Happy Hour Specials',
      restaurant: 'Burger Bros',
      location: 'Koramangala',
      address: '80 Feet Road, Koramangala 4th Block, Bangalore',
      price: 199,
      originalPrice: 399
    },
    {
      id: 3,
      image: '/images/weekend-offer.jpg',
      title: 'Hot Weekend Offer',
      restaurant: 'Pizza Paradise',
      location: 'Indiranagar',
      address: '100 Feet Road, Indiranagar, Bangalore',
      price: 249,
      originalPrice: 499
    },
    {
      id: 4,
      image: '/images/donuts.jpg',
      title: 'Special Donuts',
      restaurant: 'Sweet Treats Cafe',
      location: 'MG Road',
      address: 'Church Street, MG Road, Bengaluru',
      price: 149,
      originalPrice: 299
    }
  ];

  const handleDealClick = (deal) => {
    // Store deal details in localStorage
    localStorage.setItem('selectedDeal', JSON.stringify(deal));
    navigate('/checkout');
  };

  return (
    <div className="home-page">
      <Header />

      {/* Main Content Grid */}
      <div className="main-content">
        {/* Left Section - Food Deals Grid */}
        <div className="left-section">
          <div className="deals-grid">
            {deals.map((deal) => (
              <div 
                key={deal.id} 
                className="deal-card"
                onClick={() => handleDealClick(deal)}
              >
                <img 
                  src={deal.image} 
                  alt={deal.title} 
                  className="deal-image" 
                />
                <div className="deal-info">
                  <h3 className="deal-title">{deal.title}</h3>
                  <div className="deal-price">
                    <span className="current-price">₹{deal.price}</span>
                    <span className="original-price">₹{deal.originalPrice}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="right-section">
          {/* Top - Hero Image with Tagline */}
          <div className="hero-section">
            <img src="/images/homepage.jpg" alt="Fresh Food" className="hero-image" />
            <div className="hero-tagline">SAVE GOOD FOOD FROM GOING TO WASTE</div>
          </div>

          {/* Bottom - Steps and Logo side by side */}
          <div className="bottom-container">
            {/* Steps Section */}
            <div className="steps-section">
              <div className="step">
                <span className="step-number">1.</span> Sign in/ Log in
              </div>
              <div className="step">
                <span className="step-number">2.</span> Browse and select your ideal cuisine
              </div>
              <div className="step">
                <span className="step-number">3.</span> Specify the details and make the payment
              </div>
              <div className="step">
                <span className="step-number">4.</span> Pick-up your order from the restaurant
              </div>
            </div>

            {/* Logo Section */}
            <div className="logo-section">
              <img src="/images/logo.png" alt="Sustaina Bites" className="brand-logo" />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;