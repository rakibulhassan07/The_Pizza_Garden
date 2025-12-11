import { Link, useNavigate } from 'react-router-dom'
import { useState, useContext } from 'react'
import { AuthContext } from '../../provider/AuthProvider'
import Swal from 'sweetalert2'
import './HotDeals.css'
import useHotDeals from '../../Hooks/useHotDeals'
import useAdmin from '../../Hooks/useAdmin'
import { useCart } from '../../Context/CartContext'
import AddToCartModal from '../AddToCartModal/AddToCartModal'

const HotDeals = () => {
  const [hotDeals, loading] = useHotDeals()
  const [modalItem, setModalItem] = useState(null)
  const { addToCart } = useCart()
  const { user } = useContext(AuthContext)
  const [isAdmin] = useAdmin()
  const navigate = useNavigate()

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
    const currentPrice = item.price
    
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
  if (loading) {
    return (
      <div className="hot-deals-page">
        <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-cream-50 to-orange-50">
          <div className="relative">
            <div className="w-20 h-20 border-8 border-red-200 border-t-red-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl">🔥</span>
            </div>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-red-600" style={{ fontFamily: 'cursive' }}>
            The Pizza Garden
          </h2>
          <p className="mt-2 text-lg text-gray-600 animate-pulse">Loading hot deals...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="hot-deals-page">
      {/* Hero Banner */}
      <section className="deals-hero">
        <div className="deals-hero-content">
          <div className="fire-icon">🔥</div>
          <h1 className="deals-hero-title">Hot Deals & Special Offers</h1>
          <p className="deals-hero-subtitle">
            Limited time offers! Grab your favorite combos and meals at unbeatable prices
          </p>
        </div>
      </section>

      {/* Hot Deals Section */}
      {hotDeals.length > 0 ? (
        <section className="deals-section">
          <div className="section-header">
            <h2 className="section-title">
              <span className="fire-emoji">🔥</span> All Hot Deals
            </h2>
            <span className="deals-count">{hotDeals.length} Amazing Deals</span>
          </div>
          <div className="deals-grid">
            {hotDeals.map((deal, index) => (
              <div key={deal._id || index} className="deal-card">
                <div className="deal-badge">HOT DEAL</div>
                <img src={deal.image} alt={deal.name} className="deal-image" />
                <div className="deal-details">
                  <h3 className="deal-name">{deal.name}</h3>
                  
                  
                  {deal.items && deal.items.length > 0 && (
                    <ul className="deal-items">
                      {deal.items.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}
                  
                  <div className="deal-price-section">
                    <span className="deal-price">{deal.price} BDT</span>
                    <span className="discount-label">10% Discount Applied</span>
                  </div>
                  
                  <button 
                    className="deal-add-btn"
                    onClick={() => handleOpenModal(deal)}
                  >
                    <span>🛒</span> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="no-deals">
          <div className="no-deals-content">
            <span className="no-deals-icon">😔</span>
            <h3>No Hot Deals Available</h3>
            <p>Check back soon for amazing offers!</p>
            <Link to="/menu" className="browse-menu-btn">
              Browse Full Menu
            </Link>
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

export default HotDeals
