import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About Section */}
        <div className="footer-section">
          <h3>The Pizza Garden</h3>
          <p>
            Serving the best handcrafted pizzas, pasta, and more since 2020. 
            Fresh ingredients, authentic recipes, and a love for great food.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu/pizza">Our Menu</Link></li>
            <li><Link to="/offers">Hot Deals</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <div className="contact-info">
            <p>
              <FaMapMarkerAlt /> 123 Pizza Street, Food City, FC 12345
            </p>
            <p>
              <FaPhone /> +1 (555) 123-4567
            </p>
            <p>
              <FaEnvelope /> info@pizzagarden.com
            </p>
          </div>
        </div>

        {/* Hours */}
        <div className="footer-section">
          <h4>Opening Hours</h4>
          <div className="hours">
            <p><strong>Mon - Fri:</strong> 11:00 AM - 10:00 PM</p>
            <p><strong>Sat - Sun:</strong> 12:00 PM - 11:00 PM</p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} The Pizza Garden. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
