import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/common/Header/Header';
import Footer from '../../components/common/Footer/Footer';
import { apiService } from '../../services/api';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    foodType: 'Veg',
    allergies: '',
    peopleCount: '',
    paymentMethod: 'UPI'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Get selected deal from localStorage
    const deal = localStorage.getItem('selectedDeal');
    if (deal) {
      setSelectedDeal(JSON.parse(deal));
    }

    // Get user data
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      console.log('User data in checkout:', parsedUser); // Debug log
      setUser(parsedUser);
    } else {
      // Redirect to login if not logged in
      setError('Please login to place an order');
      setTimeout(() => navigate('/login'), 2000);
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      
      // Check if user is logged in
      if (!user._id) {
        setError('Please login to place an order');
        setTimeout(() => navigate('/login'), 2000);
        return;
      }
      
      const orderData = {
        user: user._id,
        restaurant: selectedDeal?.restaurant || 'The Andhra Kitchen',
        dealTitle: selectedDeal?.title || 'Food Deal',
        foodType: formData.foodType,
        allergies: formData.allergies,
        peopleCount: parseInt(formData.peopleCount) || 1,
        paymentMethod: formData.paymentMethod,
        totalAmount: selectedDeal?.price || 0,
        status: 'pending'
      };

      const response = await apiService.createOrder(orderData);
      
      if (response.status === 'success') {
        localStorage.setItem('lastOrderId', response.data.order._id);
        localStorage.setItem('lastOrder', JSON.stringify({
          ...orderData,
          orderId: response.data.order._id
        }));
        navigate('/thank-you');
      } else {
        setError(response.message || 'Failed to create order. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error('Order creation error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <Header />

      <div className="checkout-container">
        {/* Restaurant Banner */}
        <div className="restaurant-banner">
          <div className="restaurant-logo">
            {/* Restaurant logo icon placeholder */}
            <svg viewBox="0 0 100 100" className="logo-icon">
              <rect x="10" y="10" width="80" height="80" fill="none" stroke="white" strokeWidth="2" transform="rotate(45 50 50)"/>
              <circle cx="50" cy="30" r="4" fill="white"/>
              <circle cx="35" cy="40" r="4" fill="white"/>
              <circle cx="65" cy="40" r="4" fill="white"/>
              <circle cx="35" cy="60" r="4" fill="white"/>
              <circle cx="65" cy="60" r="4" fill="white"/>
              <circle cx="50" cy="50" r="4" fill="white"/>
              <circle cx="50" cy="70" r="4" fill="white"/>
            </svg>
          </div>
          <h1 className="restaurant-name">{selectedDeal?.restaurant || 'The Andhra Kitchen'}</h1>
        </div>

        <div className="checkout-content">
          {/* Left Section - Restaurant Info & Ratings */}
          <div className="left-section">
            {/* Selected Deal Info */}
            {selectedDeal && (
              <div className="selected-deal-card">
                <img src={selectedDeal.image} alt={selectedDeal.title} className="selected-deal-image" />
                <div className="selected-deal-info">
                  <h2>{selectedDeal.title}</h2>
                  <div className="selected-deal-price">
                    <span className="price-current">₹{selectedDeal.price}</span>
                    <span className="price-original">₹{selectedDeal.originalPrice}</span>
                    <span className="price-discount">
                      {Math.round(((selectedDeal.originalPrice - selectedDeal.price) / selectedDeal.originalPrice) * 100)}% OFF
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Restaurant Details */}
            <div className="restaurant-info-card">
              <p className="info-item"><strong>Cuisine:</strong> Indian/ Veg & Non-Veg</p>
              <p className="info-item"><strong>Address:</strong> {selectedDeal?.address || '3rd floor, 152/5, Neeladri Rd, Neeladri Nagar, Electronic City Phase I, Electronic City, Bengaluru, Karnataka 560100'}</p>
            </div>

            {/* User Details Card */}
            {user && (
              <div className="user-details-card">
                <h3>Your Details</h3>
                <p className="info-item"><strong>Name:</strong> {user.name || 'N/A'}</p>
                <p className="info-item"><strong>Email:</strong> {user.email || 'N/A'}</p>
                <p className="info-item"><strong>Phone:</strong> {user.phone || 'Not provided'}</p>
              </div>
            )}

            {/* Ratings Card */}
            <div className="ratings-card">
              <div className="rating-header">
                <span className="rating-score">4.6</span>
                <span className="rating-stars">★★★★★</span>
              </div>
              <div className="rating-list">
                <div className="rating-row">
                  <span>Overall experience</span>
                  <span className="rating-value">4.5</span>
                </div>
                <div className="rating-row">
                  <span>Taste and quality</span>
                  <span className="rating-value">4.8</span>
                </div>
                <div className="rating-row">
                  <span>Variety of content</span>
                  <span className="rating-value">4.5</span>
                </div>
                <div className="rating-row">
                  <span>Food quantity</span>
                  <span className="rating-value">4.5</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Order Form */}
          <div className="right-section">
            {error && <div className="error-message">{error}</div>}
            
            <form onSubmit={handleSubmit} className="order-form">
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Veg/Non-Veg"
                    value={formData.foodType}
                    onChange={(e) => setFormData({...formData, foodType: e.target.value})}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Allergies"
                    value={formData.allergies}
                    onChange={(e) => setFormData({...formData, allergies: e.target.value})}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <input
                    type="number"
                    placeholder="No. of people to feed"
                    value={formData.peopleCount}
                    onChange={(e) => setFormData({...formData, peopleCount: e.target.value})}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <select
                    value={formData.paymentMethod}
                    onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                    className="form-input"
                    required
                  >
                    <option value="UPI">UPI</option>
                    <option value="Card">Card</option>
                    <option value="Cash">Pay in Cash</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="pay-now-btn" disabled={loading}>
                {loading ? 'Processing...' : 'Pay Now'}
              </button>
            </form>

            {/* Food Images */}
            <div className="food-images">
              <img src="/images/pure-veg.jpg" alt="Food 1" className="food-img" />
              <img src="/images/donuts.jpg" alt="Food 2" className="food-img" />
              <img src="/images/weekend-offer.jpg" alt="Food 3" className="food-img" />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default CheckoutPage;