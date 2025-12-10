import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Home.css'
import useMenu from '../../Hooks/useMenu'

const Home = () => {
  const [menu, loading] = useMenu()
  const [navigating, setNavigating] = useState(false)

  const handleNavigation = (e, link) => {
    e.preventDefault()
    setNavigating(true)
    setTimeout(() => {
      window.location.href = link
    }, 1000)
  }

  // Show loading state
  if (loading || navigating) { 
    return (
      <div className="home-page">
        <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-cream-50 to-orange-50">
          <div className="relative">
            {/* Spinning Pizza Icon */}
            <div className="w-20 h-20 border-8 border-red-200 border-t-red-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl">🍕</span>
            </div>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-red-600" style={{ fontFamily: 'cursive' }}>
            The Pizza Garden
          </h2>
          <p className="mt-2 text-lg text-gray-600 animate-pulse">Loading delicious menu...</p>
        </div>
      </div>
    )
  }

  const menuCategories = [
    { name: 'Pizza', icon: '🍕', category: 'Pizza' },
    { name: 'Pasta', icon: '🍝', category: 'Pasta' },
    { name: 'Chowmeine', icon: '🍜', category: 'Chowmeine' },
    { name: 'Salad', icon: '🥗', category: 'Salad' },
    { name: 'Burger', icon: '🍔', category: 'Burger' },
    { name: 'Sandwich', icon: '🥪', category: 'Sandwich' },
    { name: 'Shawarma', icon: '🌯', category: 'Shawarma' },
    { name: 'Momos', icon: '🥟', category: 'Momos' },
    { name: 'Wings', icon: '🍗', category: 'Wings' },
    { name: 'Lollipop', icon: '🍖', category: 'Lollipop' },
    { name: 'Fry', icon: '🍟', category: 'Fry' },
    { name: 'Nachos', icon: '🌮', category: 'Nachos' },
    { name: 'Meat Box', icon: '🍱', category: 'Meat Box' },
    { name: 'Smoothie', icon: '🥤', category: 'Smoothie' },
    { name: 'Drinks', icon: '🍹', category: 'Drinks' },
    { name: 'Soup', icon: '🍲', category: 'Soup' }
  ]

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <span className="badge">HOT & FRESH</span>
            <h1 className="hero-title">Proudly serving the best pizza around.</h1>
            <p className="hero-description">
              Crafted with hand-tossed dough, quality ingredients, and delivered right on time. Order today!
            </p>
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&h=600&fit=crop" 
              alt="Delicious Pizza" 
            />
          </div>
        </div>
      </section>

      {/* Menu Categories Section */}
      <section className="menu-section">
        <h2 className="section-title">Explore Our Menu</h2>
        <div className="menu-grid">
          {menuCategories.map((category, index) => (
            <Link 
              to={`/menu?category=${category.category}`}
              key={index} 
              className="menu-card"
            >
              <div className="menu-icon">{category.icon}</div>
              <h3 className="menu-name">{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
