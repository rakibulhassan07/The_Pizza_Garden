import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaChevronDown, FaBars } from 'react-icons/fa'; 
import { useCart } from '../../Context/CartContext';
import './Navbar.css'; 

// NOTE: Remember to install the necessary libraries:
// npm install react-router-dom react-icons

const Navbar = () => {
  const { getCartCount } = useCart();
  // State for controlling the visibility of the "Our Menu" dropdown
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // State for controlling the mobile menu (optional, but good practice)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* 1. Logo Section */}
      <Link to="/" className="nav-logo">
        <img src="/src/assets/a1fe4305-08bf-46f1-9984-936288ef5fad.jpeg" alt="Pizza Garden" className="logo-img" />
        <span className="logo-text">The Pizza Garden</span>
      </Link>

      {/* 2. Navigation Links (Desktop View) */}
      <ul className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <li>
          <Link to="/" className="nav-link">Home</Link>
        </li>
        <li>
          <Link to="/menu" className="nav-link">All Menu</Link>
        </li>
        <li>
          <Link to="/hot-deals" className="nav-link">Hot Deals</Link>
        </li>
        <li>
          <Link to="/about" className="nav-link">About Us</Link>
        </li>
      </ul>

      {/* 3. Cart & CTA Section */}
      <div className="nav-actions">
        {/* Cart Icon */}
        <Link to="/cart" className="cart-container">
          <FaShoppingCart />
          <span className="cart-count">{getCartCount()}</span>
        </Link>
        
        {/* Mobile Menu Toggle Icon */}
        <div className="mobile-menu-icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <FaBars />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;