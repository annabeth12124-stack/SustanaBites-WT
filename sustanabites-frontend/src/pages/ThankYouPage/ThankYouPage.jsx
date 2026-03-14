import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/common/Header/Header';
import Footer from '../../components/common/Footer/Footer';
import './ThankYouPage.css';

const ThankYouPage = () => {
  const navigate = useNavigate();
  const [orderDetails, setOrderDetails] = useState({
    orderId: '########',
    restaurant: 'XXXX',
    dealTitle: 'XXXX',
    peopleCount: 'XXXX',
    totalAmount: 0,
    pickupTime: '##:##',
    paymentMethod: 'XXXX',
    userName: 'XXXX',
    userEmail: 'XXXX',
    userPhone: 'XXXX',
    address: '3rd floor, 152/5, Neeladri Rd, Neeladri Nagar, Electronic City Phase I, Electronic City, Bengaluru, Karnataka 560100'
  });

  useEffect(() => {
    // Get order details from localStorage
    const lastOrder = localStorage.getItem('lastOrder');
    const selectedDeal = localStorage.getItem('selectedDeal');
    const userData = localStorage.getItem('user');
    
    if (lastOrder) {
      const order = JSON.parse(lastOrder);
      const deal = selectedDeal ? JSON.parse(selectedDeal) : null;
      const user = userData ? JSON.parse(userData) : null;
      
      // Calculate pickup time (30 minutes from now)
      const pickupTime = new Date(Date.now() + 30 * 60 * 1000);
      const hours = pickupTime.getHours().toString().padStart(2, '0');
      const minutes = pickupTime.getMinutes().toString().padStart(2, '0');
      
      setOrderDetails({
        orderId: order.orderId || '########',
        restaurant: order.restaurant || 'The Andhra Kitchen',
        dealTitle: order.dealTitle || deal?.title || 'Food Deal',
        peopleCount: order.peopleCount || 1,
        totalAmount: order.totalAmount || deal?.price || 0,
        pickupTime: `${hours}:${minutes}`,
        paymentMethod: order.paymentMethod || 'UPI',
        userName: user?.name || 'Guest',
        userEmail: user?.email || 'Not provided',
        userPhone: user?.phone || 'Not provided',
        address: deal?.address || '3rd floor, 152/5, Neeladri Rd, Neeladri Nagar, Electronic City Phase I, Electronic City, Bengaluru, Karnataka 560100'
      });
    }
  }, []);

  return (
    <div className="thankyou-page">
      <Header />

      {/* Main Content */}
      <div className="thankyou-container">
        <div className="thankyou-content">
          {/* Success Message with Checkmark */}
          <div className="success-section">
            <div className="checkmark-circle">
              <svg className="checkmark" viewBox="0 0 52 52">
                <circle className="checkmark-circle-bg" cx="26" cy="26" r="25" fill="none"/>
                <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
              </svg>
            </div>
            <h1 className="thank-you-title">Thank you!!</h1>
          </div>

          {/* Confirmation Text */}
          <div className="confirmation-section">
            <p className="confirmation-text">Your order has been confirmed</p>
            <p className="order-id">Order ID: {orderDetails.orderId}</p>
          </div>

          {/* Order Summary Box */}
          <div className="order-summary-box">
            <h2 className="summary-title">Order Summary</h2>
            <div className="summary-details">
              <p><strong>Customer Name:</strong> {orderDetails.userName}</p>
              <p><strong>Email:</strong> {orderDetails.userEmail}</p>
              <p><strong>Phone:</strong> {orderDetails.userPhone}</p>
              <p><strong>Deal:</strong> {orderDetails.dealTitle}</p>
              <p><strong>Restaurant:</strong> {orderDetails.restaurant}</p>
              <p><strong>No. of people to feed:</strong> {orderDetails.peopleCount}</p>
              <p><strong>Total Amount:</strong> ₹{orderDetails.totalAmount}</p>
              <p><strong>Payment Method:</strong> {orderDetails.paymentMethod}</p>
              <p><strong>Pick-Up time:</strong> {orderDetails.pickupTime}</p>
              <p><strong>Address:</strong> {orderDetails.address}</p>
            </div>
            <button className="get-bill-btn" onClick={() => window.print()}>Get Bill</button>
          </div>
        </div>

        {/* Footer with Logo and Social Icons */}
        <Footer />
      </div>
    </div>
  );
};

export default ThankYouPage;