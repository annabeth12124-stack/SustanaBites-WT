import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    // Clear user data and redirect to login
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('selectedDeal');
    localStorage.removeItem('lastOrder');
    localStorage.removeItem('lastOrderId');
    setUser(null);
    navigate('/login');
  };

  return (
    <header className="main-header">
      <div className="header-left">
        <button className="header-btn" onClick={() => navigate('/')}>Home</button>
        {!user ? (
          <button className="header-btn" onClick={() => navigate('/login')}>Login</button>
        ) : (
          <>
            <button className="header-btn" onClick={() => navigate('/browse')}>Browse</button>
            <span className="user-greeting">Hello, {user.name}!</span>
            <button className="header-btn logout-btn" onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
      <div className="header-right">
        <img src="/images/logo.png" alt="Sustaina Bites Logo" className="header-logo" />
      </div>
    </header>
  );
};

export default Header;