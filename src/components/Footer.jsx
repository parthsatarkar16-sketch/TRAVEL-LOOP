import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login';

  if (isAuthPage) return null;

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <h3 className="footer-logo">Traveloop</h3>
          <p className="footer-tagline">Plan your dream journey with ease.</p>
        </div>
        
        <div className="footer-links">
          <div className="footer-column">
            <h4>Explore</h4>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/city-search">Destinations</Link>
            <Link to="/activity-search">Activities</Link>
          </div>
          <div className="footer-column">
            <h4>Account</h4>
            <Link to="/my-trips">My Trips</Link>
            <Link to="/profile">Settings</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Traveloop. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
