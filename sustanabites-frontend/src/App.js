import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Your Pages
import HomePage from './pages/HomePage/HomePage';
import CheckoutPage from './pages/CheckoutPage/CheckoutPage';
import ThankYouPage from './pages/ThankYouPage/ThankYouPage';
import LoginPage from './pages/LoginPage/LoginPage';
import SignUpPage from './pages/SignUpPage/SignUpPage';
import BrowsePage from './pages/BrowsePage/Browse';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Header removed from here since it's now in HomePage */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/browse" element={<BrowsePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;