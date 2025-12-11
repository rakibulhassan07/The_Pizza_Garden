import { Link, useNavigate } from 'react-router-dom'
import { useState, useContext } from 'react'
import { AuthContext } from '../../provider/AuthProvider'
import Swal from 'sweetalert2'
import './Home.css'
import useMenu from '../../Hooks/useMenu'
import useHotDeals from '../../Hooks/useHotDeals'
import useAdmin from '../../Hooks/useAdmin'
import { useCart } from '../../Context/CartContext'
import AddToCartModal from '../AddToCartModal/AddToCartModal'

const Home = () => {
  const [menu, loading] = useMenu()
  const [hotDeals, hotDealsLoading] = useHotDeals()
  const [navigating, setNavigating] = useState(false)
  const [modalItem, setModalItem] = useState(null)
  const { addToCart } = useCart()
  const { user } = useContext(AuthContext)
  const [isAdmin] = useAdmin()
  const navigate = useNavigate()

  const handleNavigation = (e, link) => {
    e.preventDefault()
    setNavigating(true)
    setTimeout(() => {
      window.location.href = link
    }, 1000)
  }

  const handleOpenModal = (item) => {
    if (!user) {
      navigate('/login', { state: { from: location } })
      return
    }
    if (isAdmin) {
      Swal.fire({
        icon: 'info',
        title: 'Admin Account',
        text: 'Admins cannot add items to cart. Please use a customer account to place orders.',
        confirmButtonColor: '#dc2626'
      })
      return
    }
    setModalItem(item)
  }

  const handleCloseModal = () => {
    setModalItem(null)
  }

  const handleAddToCart = (item, quantity = 1) => {
    const currentPrice = item.discountedPrice || item.price
    
    const cartItem = {
      name: item.name,
      price: currentPrice,
      size: null,
      image: item.image,
      category: item.category
    }
    
    for (let i = 0; i < quantity; i++) {
      addToCart(cartItem)
    }
  }

  // Show loading state
  if (loading || hotDealsLoading || navigating) { 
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

  // Filter Special Combo Offers
  const comboOffers = menu.filter(item => item.category === 'Special Combo Offer')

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

      {/* Hot Deals Section */}
      {hotDeals.length > 0 && (
        <section className="combo-offers-section">
          <div className="section-header">
            <h2 className="section-title">Hot Deals</h2>
            <Link to="/hot-deals" className="view-all-link">
              View All →
            </Link>
          </div>
          <div className="combo-offers-grid">
            {hotDeals.slice(0, 4).map((deal, index) => (
              <div key={index} className="combo-offer-card">
                <div className="combo-badge-home">HOT DEAL</div>
                <img src={deal.image} alt={deal.name} className="combo-image" />
                <div className="combo-details">
                  <h3 className="combo-name">{deal.name}</h3>
              
                  
                  {deal.items && deal.items.length > 0 && (
                    <ul className="combo-items">
                      {deal.items.slice(0, 3).map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}
                  
                  <div className="combo-price-section">
                    <span className="combo-discounted-price">{deal.price} BDT</span>
                    <span className="combo-discount-badge">10% Discount</span>
                  </div>
                  
                  <button 
                    className="combo-add-btn"
                    onClick={() => handleOpenModal(deal)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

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
 {/* Special Combo Offers Section */}
      {comboOffers.length > 0 && (
        <section className="combo-offers-section">
          <div className="section-header">
            <h2 className="section-title">Special Combo Offers</h2>
            <Link to="/menu?category=Special Combo Offer" className="view-all-link">
              View All →
            </Link>
          </div>
          <div className="combo-offers-grid">
            {comboOffers.slice(0, 4).map((combo, index) => (
              <div key={index} className="combo-offer-card">
                <div className="combo-badge-home">Special Offer</div>
                <img src={combo.image} alt={combo.name} className="combo-image" />
                <div className="combo-details">
                  <h3 className="combo-name">{combo.name}</h3>
              
                  
                  {combo.items && combo.items.length > 0 && (
                    <ul className="combo-items">
                      {combo.items.slice(0, 3).map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}
                  
                  <div className="combo-price-section">
                    {combo.originalPrice && (
                      <span className="combo-original-price">{combo.originalPrice} BDT</span>
                    )}
                    <span className="combo-discounted-price">{combo.discountedPrice} BDT</span>
                    {combo.discount && (
                      <span className="combo-discount-badge">Save {combo.discount} BDT</span>
                    )}
                  </div>
                  
                  <button 
                    className="combo-add-btn"
                    onClick={() => handleOpenModal(combo)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      {/* Add to Cart Modal */}
      {modalItem && (
        <AddToCartModal
          item={modalItem}
          selectedSize={null}
          onClose={handleCloseModal}
          onAddToCart={(quantity) => handleAddToCart(modalItem, quantity)}
        />
      )}
    </div>
  )
}

export default Home
