import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-logo">
        <img src="/images/logo.png" alt="Sustaina Bites" className="footer-logo-img" />
      </div>
      <div className="social-icons">
        <a href="https://www.instagram.com" className="social-icon" target="_blank" rel="noopener noreferrer">
          <img src="/images/instagram.png" alt="Instagram" />
        </a>
        <a href="https://www.twitter.com" className="social-icon" target="_blank" rel="noopener noreferrer">
          <img src="/images/twitter.png" alt="Twitter" />
        </a>
        <a href="https://www.facebook.com" className="social-icon" target="_blank" rel="noopener noreferrer">
          <img src="/images/facebook.png" alt="Facebook" />
        </a>
        <a href="https://www.youtube.com" className="social-icon" target="_blank" rel="noopener noreferrer">
          <img src="/images/youtube.png" alt="YouTube" />
        </a>
        <a href="https://www.reddit.com" className="social-icon" target="_blank" rel="noopener noreferrer">
          <img src="/images/reddit.png" alt="Reddit" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
