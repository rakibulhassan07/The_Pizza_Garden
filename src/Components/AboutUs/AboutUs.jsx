import { Link, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../../provider/AuthProvider'
import { FaUser } from 'react-icons/fa'
import './AboutUs.css'

const AboutUs = () => {
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)

  const handleLoginClick = () => {
    navigate('/login')
  }
  const stats = [
    { number: '4+', label: 'Years Experience' },
    { number: '5000+', label: 'Happy Customers' },
    { number: '50+', label: 'Menu Items' },
    { number: '100%', label: 'Fresh Ingredients' }
  ]

  const values = [
    {
      icon: '🍕',
      title: 'Quality First',
      description: 'We use only the finest ingredients, hand-selected daily to ensure every bite exceeds expectations.'
    },
    {
      icon: '⚡',
      title: 'Fast Delivery',
      description: 'Hot, fresh food delivered to your door within 30 minutes. Your satisfaction is our priority.'
    },
    {
      icon: '❤️',
      title: 'Made with Love',
      description: 'Every dish is crafted with passion by our experienced chefs who treat every order like their own.'
    },
    {
      icon: '🌟',
      title: 'Customer Focused',
      description: 'Your feedback shapes our menu. We continuously innovate to serve you better every day.'
    }
  ]


  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <h1 className="about-hero-title">Welcome to The Pizza Garden</h1>
          <p className="about-hero-subtitle">
            Where Every Bite Tells a Story of Passion, Quality, and Tradition
          </p>
          <div className="about-hero-badge">
            🍕 Serving Bohodarhut, Parida Para, Taltola 
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

  

      {/* Values Section */}
      <section className="values-section">
        <div className="values-container">
          <span className="section-badge">What We Stand For</span>
          <h2 className="section-title">Our Core Values</h2>
          <p className="section-subtitle">
            These principles guide everything we do, from sourcing ingredients to serving our customers
          </p>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


     

      {/* Contact Info Section */}
      <section className="contact-info-section">
        <div className="contact-info-container">
          <div className="contact-info-card">
            <div className="contact-icon">📍</div>
            <h3>Visit Us</h3>
            <p>Bohodarhut, Parida Para, Taltola</p>
            <p>Open Daily: 4:00 PM - 4:00 AM</p>
          </div>
          <div className="contact-info-card">
            <div className="contact-icon">📞</div>
            <h3>Call Us</h3>
            <p>+8801623-197954</p>
            <p>We're here to help!</p>
          </div>
          <div className="contact-info-card">
            <div className="contact-icon">🍕</div>
            <h3>Order Now</h3>
            <p>Fast delivery to your door</p>
            <Link to="/menu" className="contact-link">View Menu</Link>
          </div>
          {/* Admin Login Icon - Only show if not logged in */}
          {!user && (
            <div className="contact-info-card admin-card-small">
              <div 
                className="contact-icon admin-icon-small" 
                onClick={handleLoginClick} 
                style={{ cursor: 'pointer' }}
              >
                🔐
              </div>
             
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Experience The Best?</h2>
          <p className="cta-text">
            Join thousands of satisfied customers who trust The Pizza Garden for delicious, 
            quality food delivered fresh to their door.
          </p>
          <div className="cta-buttons">
            <Link to="/menu" className="cta-btn primary">
              Order Now
            </Link>
            <Link to="/hot-deals" className="cta-btn secondary">
              View Hot Deals
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs
