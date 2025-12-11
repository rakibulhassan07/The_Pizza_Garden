import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaChevronDown, FaBars, FaUser, FaSignOutAlt, FaUserShield } from 'react-icons/fa'; 
import { useCart } from '../../Context/CartContext';
import { AuthContext } from '../../provider/AuthProvider';
import useAdmin from '../../Hooks/useAdmin';
import './Navbar.css'; 

// NOTE: Remember to install the necessary libraries:
// npm install react-router-dom react-icons

const Navbar = () => {
  const { getCartCount } = useCart();
  const { user, logOut } = useContext(AuthContext);
  const [isAdmin] = useAdmin();
  const navigate = useNavigate();
  // State for controlling the visibility of the "Our Menu" dropdown
  const [dropdownOpen, setDropdownOpen] = useState(false);
  // State for user dropdown menu
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  // State for controlling the mobile menu (optional, but good practice)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLoginClick = () => {
    navigate('/login');
  };

  const handleLogout = () => {
    logOut()
      .then(() => {
        navigate('/');
        setUserDropdownOpen(false);
      })
      .catch(error => console.error('Logout error:', error));
  };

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
        {/* Login Button or User Profile */}
        {user ? (
          <div className="user-profile-container">
            <div 
              className="user-profile" 
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            >
              <img 
                src={user.photoURL} 
                alt={user.displayName} 
                className="user-avatar"
              />
            </div>
            
            {userDropdownOpen && (
              <div className="user-dropdown">
                <div className="user-info">
                  <img 
                    src={user.photoURL} 
                    alt={user.displayName} 
                    className="user-dropdown-avatar"
                  />
                  <div className="user-details">
                    <p className="user-name">{user.displayName}</p>
                    <p className="user-email">{user.email}</p>
                  </div>
                </div>
                <div className="user-dropdown-divider"></div>
                {isAdmin && (
                  <>
                    <Link to="/admin/dashboard" className="admin-link" onClick={() => setUserDropdownOpen(false)}>
                      <FaUserShield />
                      <span>Admin Dashboard</span>
                    </Link>
                    <div className="user-dropdown-divider"></div>
                  </>
                )}
                <button onClick={handleLogout} className="logout-btn">
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <button onClick={handleLoginClick} className="login-btn">
            <FaUser className="login-icon" />
            <span>Login</span>
          </button>
        )}

        {/* Cart Icon - Only show when user is logged in and not an admin */}
        {user && !isAdmin && (
          <Link to="/cart" className="cart-container">
            <FaShoppingCart />
            <span className="cart-count">{getCartCount()}</span>
          </Link>
        )}
        
        {/* Mobile Menu Toggle Icon */}
        <div className="mobile-menu-icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <FaBars />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;