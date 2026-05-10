import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PlaneTakeoff, User, Menu } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login';

  if (isAuthPage) return null;

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <PlaneTakeoff size={28} className="logo-icon" />
          <span>Traveloop</span>
        </Link>
        
        <div className="navbar-links">
          <Link to="/dashboard" className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}>Dashboard</Link>
          <Link to="/my-trips" className={`nav-link ${location.pathname === '/my-trips' ? 'active' : ''}`}>My Trips</Link>
          <Link to="/create-trip" className={`nav-link ${location.pathname === '/create-trip' ? 'active' : ''}`}>Create Trip</Link>
        </div>

        <div className="navbar-actions">
          <Link to="/profile" className="profile-btn">
            <User size={20} />
          </Link>
          <button className="mobile-menu-btn">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
