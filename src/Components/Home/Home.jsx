import { Link } from 'react-router-dom'
import { useState, useContext } from 'react'
import { AuthContext } from '../../provider/AuthProvider'
import Swal from 'sweetalert2'
import './Home.css'
import useMenu from '../../Hooks/useMenu'
import useHotDeals from '../../Hooks/useHotDeals'
import useAdmin from '../../Hooks/useAdmin'
import useReviews from '../../Hooks/useReviews'
import { useCart } from '../../Context/CartContext'
import AddToCartModal from '../AddToCartModal/AddToCartModal'
import { FaStar, FaUser, FaQuoteLeft } from 'react-icons/fa'

const Home = () => {
  const [menu, loading] = useMenu()
  const [hotDeals, hotDealsLoading] = useHotDeals()
  const [reviews, reviewsLoading] = useReviews()
  const [navigating, setNavigating] = useState(false)
  const [modalItem, setModalItem] = useState(null)
  const { addToCart } = useCart()
  const { user } = useContext(AuthContext)
  const [isAdmin] = useAdmin()

  // Filter for 5-star reviews and take only 4
  const fiveStarReviews = reviews.filter(review => review.rating === 5).slice(0, 4)

  const handleNavigation = (e, link) => {
    e.preventDefault()
    setNavigating(true)
    setTimeout(() => {
      window.location.href = link
    }, 1000)
  }

  const handleOpenModal = (item) => {
    if (user && isAdmin) {
      Swal.fire({
        icon: 'info',
        title: 'Admin Account',
        text: 'Admins cannot add items to cart. This feature is for customers only.',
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
      <section className="hero-section" style={{
        background: 'linear-gradient(135deg, #fee2e2 0%, #fef2f2 50%, #fff7ed 100%)',
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(2rem, 6vw, 4rem) clamp(1rem, 3vw, 2rem)'
      }}>
        {/* Decorative Elements */}
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(220, 38, 38, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-30px',
          left: '-30px',
          width: '150px',
          height: '150px',
          background: 'radial-gradient(circle, rgba(251, 146, 60, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 8s ease-in-out infinite reverse'
        }}></div>
        
        <div className="hero-content" style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'clamp(2rem, 5vw, 4rem)',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1
        }}>
          <div className="hero-text">
            <span className="badge" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'linear-gradient(135deg, #dc2626, #991b1b)',
              color: 'white',
              padding: 'clamp(8px, 2vw, 12px) clamp(16px, 3vw, 24px)',
              borderRadius: '50px',
              fontSize: 'clamp(0.75rem, 2vw, 0.9rem)',
              fontWeight: '700',
              marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
              boxShadow: '0 4px 15px rgba(220, 38, 38, 0.3)',
              animation: 'pulse 2s ease-in-out infinite'
            }}>
              <span style={{fontSize: 'clamp(1rem, 2.5vw, 1.2rem)'}}>🔥</span> HOT & FRESH
            </span>
            <h1 className="hero-title" style={{
              fontSize: 'clamp(2rem, 6vw, 3.5rem)',
              fontWeight: '800',
              lineHeight: '1.2',
              marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
              background: 'linear-gradient(135deg, #dc2626, #991b1b, #dc2626)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundSize: '200% auto',
              animation: 'shimmer 3s linear infinite'
            }}>
              Proudly serving the best pizza around
              <span style={{
                display: 'inline-block',
                fontSize: 'clamp(2.5rem, 7vw, 4rem)',
                marginLeft: 'clamp(8px, 2vw, 16px)',
                animation: 'bounce 2s ease-in-out infinite'
              }}>🍕</span>
            </h1>
            <p className="hero-description" style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
              color: '#6b7280',
              lineHeight: '1.6',
              marginBottom: 'clamp(1.5rem, 4vw, 2rem)',
              fontWeight: '500'
            }}>
              Crafted with hand-tossed dough, quality ingredients, and delivered right on time. Order today and taste the difference! 
            </p>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'clamp(12px, 3vw, 16px)',
              marginBottom: 'clamp(1.5rem, 4vw, 2rem)'
            }}>
              <Link to="/menu" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'clamp(8px, 2vw, 10px)',
                background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                color: 'white',
                padding: 'clamp(14px, 3vw, 18px) clamp(28px, 5vw, 36px)',
                borderRadius: 'clamp(10px, 2.5vw, 12px)',
                textDecoration: 'none',
                fontWeight: '700',
                fontSize: 'clamp(1rem, 2.5vw, 1.1rem)',
                boxShadow: '0 8px 24px rgba(220, 38, 38, 0.4)',
                transition: 'all 0.3s ease',
                transform: 'translateY(0)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(220, 38, 38, 0.5)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(220, 38, 38, 0.4)';
              }}>
                <span style={{fontSize: 'clamp(1.2rem, 3vw, 1.4rem)'}}>🍕</span> Order Now
              </Link>
              <Link to="/hot-deals" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'clamp(8px, 2vw, 10px)',
                background: 'white',
                color: '#dc2626',
                padding: 'clamp(14px, 3vw, 18px) clamp(28px, 5vw, 36px)',
                borderRadius: 'clamp(10px, 2.5vw, 12px)',
                textDecoration: 'none',
                fontWeight: '700',
                fontSize: 'clamp(1rem, 2.5vw, 1.1rem)',
                border: '2px solid #dc2626',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(220, 38, 38, 0.2)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = '#fef2f2';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'white';
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                <span style={{fontSize: 'clamp(1.2rem, 3vw, 1.4rem)'}}>🔥</span> Hot Deals
              </Link>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(1.5rem, 4vw, 2.5rem)',
              padding: 'clamp(1rem, 3vw, 1.5rem)',
              background: 'white',
              borderRadius: 'clamp(10px, 2.5vw, 12px)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
            }}>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: '800', color: '#dc2626'}}>50+</div>
                <div style={{fontSize: 'clamp(0.75rem, 2vw, 0.875rem)', color: '#6b7280', fontWeight: '500'}}>Menu Items</div>
              </div>
              <div style={{width: '1px', height: '40px', background: '#e5e7eb'}}></div>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: '800', color: '#dc2626'}}>30min</div>
                <div style={{fontSize: 'clamp(0.75rem, 2vw, 0.875rem)', color: '#6b7280', fontWeight: '500'}}>Fast Delivery</div>
              </div>
              <div style={{width: '1px', height: '40px', background: '#e5e7eb'}}></div>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: '800', color: '#dc2626'}}>5★</div>
                <div style={{fontSize: 'clamp(0.75rem, 2vw, 0.875rem)', color: '#6b7280', fontWeight: '500'}}>Rated</div>
              </div>
            </div>
          </div>
          <div className="hero-image" style={{
            position: 'relative',
            animation: 'float 6s ease-in-out infinite'
          }}>
            
            <img 
              src="https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&h=600&fit=crop" 
              alt="Delicious Pizza"
              style={{
                width: '100%',
                borderRadius: 'clamp(16px, 4vw, 24px)',
                boxShadow: '0 20px 60px rgba(220, 38, 38, 0.3)',
                border: '4px solid white'
              }}
            />
            <div style={{
              position: 'absolute',
              bottom: '-15px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'white',
              padding: 'clamp(10px, 2.5vw, 14px) clamp(20px, 4vw, 28px)',
              borderRadius: 'clamp(8px, 2vw, 10px)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(8px, 2vw, 12px)',
              fontWeight: '700',
              fontSize: 'clamp(0.875rem, 2.5vw, 1rem)'
            }}>
              <span style={{color: '#fbbf24', fontSize: 'clamp(1rem, 2.5vw, 1.2rem)'}}>⭐⭐⭐⭐⭐</span>
              <span style={{color: '#1f2937'}}>4.9/5 Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Hot Deals Section */}
      {hotDeals.length > 0 && (
        <section className="combo-offers-section" style={{
          padding: 'clamp(2rem, 6vw, 4rem) clamp(1rem, 3vw, 2rem)',
          background: 'linear-gradient(to bottom, #fff7ed 0%, #ffedd5 100%)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative Background Elements */}
          <div style={{
            position: 'absolute',
            top: '20px',
            right: '50px',
            width: '100px',
            height: '100px',
            background: 'radial-gradient(circle, rgba(251, 146, 60, 0.15) 0%, transparent 70%)',
            borderRadius: '50%',
            animation: 'float 8s ease-in-out infinite'
          }}></div>
          <div style={{
            position: 'absolute',
            bottom: '40px',
            left: '80px',
            width: '120px',
            height: '120px',
            background: 'radial-gradient(circle, rgba(220, 38, 38, 0.1) 0%, transparent 70%)',
            borderRadius: '50%',
            animation: 'float 10s ease-in-out infinite reverse'
          }}></div>
          
          <div className="section-header" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            maxWidth: '1400px',
            margin: '0 auto clamp(2rem, 4vw, 3rem)',
            position: 'relative',
            zIndex: 1
          }}>
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'clamp(8px, 2vw, 12px)',
                background: 'linear-gradient(135deg, #fb923c, #f97316)',
                color: 'white',
                padding: 'clamp(6px, 1.5vw, 8px) clamp(12px, 3vw, 16px)',
                borderRadius: '50px',
                fontSize: 'clamp(0.75rem, 2vw, 0.85rem)',
                fontWeight: '700',
                marginBottom: 'clamp(8px, 2vw, 12px)',
                boxShadow: '0 4px 12px rgba(251, 146, 60, 0.3)',
                animation: 'pulse 2s ease-in-out infinite'
              }}>
                <span style={{fontSize: 'clamp(1rem, 2.5vw, 1.2rem)'}}>🔥</span> LIMITED TIME
              </div>
              <h2 className="section-title" style={{
                fontSize: 'clamp(1.75rem, 5vw, 2.5rem)',
                fontWeight: '800',
                background: 'linear-gradient(135deg, #dc2626, #f97316)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: 'clamp(6px, 1.5vw, 8px)'
              }}>
                Hot Deals 🎉
              </h2>
              <p style={{
                fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                color: '#78716c',
                fontWeight: '500'
              }}>Don't miss out on these amazing offers!</p>
            </div>
            <Link to="/hot-deals" className="view-all-link" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'clamp(6px, 1.5vw, 8px)',
              background: 'linear-gradient(135deg, #dc2626, #991b1b)',
              color: 'white',
              padding: 'clamp(10px, 2.5vw, 14px) clamp(20px, 4vw, 28px)',
              borderRadius: 'clamp(8px, 2vw, 10px)',
              textDecoration: 'none',
              fontWeight: '700',
              fontSize: 'clamp(0.875rem, 2vw, 1rem)',
              boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)',
              transition: 'all 0.3s ease'
            }}>
              View All <span style={{fontSize: 'clamp(1rem, 2.5vw, 1.2rem)'}}>→</span>
            </Link>
          </div>
          <div className="combo-offers-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(1.25rem, 3vw, 2rem)',
            maxWidth: '1400px',
            margin: '0 auto',
            position: 'relative',
            zIndex: 1
          }}>
            {hotDeals.slice(0, 4).map((deal, index) => (
              <div key={index} className="combo-offer-card" style={{
                background: 'white',
                borderRadius: 'clamp(12px, 3vw, 16px)',
                overflow: 'hidden',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
                transition: 'all 0.4s ease',
                position: 'relative',
                border: '2px solid #fed7aa',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(220, 38, 38, 0.25)';
                e.currentTarget.style.borderColor = '#fb923c';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)';
                e.currentTarget.style.borderColor = '#fed7aa';
              }}>
                {/* Animated Badge */}
                
                
                {/* Discount Badge */}
                <div style={{
                  position: 'absolute',
                  top: 'clamp(12px, 3vw, 16px)',
                  right: 'clamp(12px, 3vw, 16px)',
                  background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                  color: 'white',
                  padding: 'clamp(8px, 2vw, 10px)',
                  borderRadius: '50%',
                  fontSize: 'clamp(0.75rem, 2vw, 0.9rem)',
                  fontWeight: '800',
                  zIndex: 2,
                  boxShadow: '0 4px 12px rgba(220, 38, 38, 0.4)',
                  textAlign: 'center',
                  minWidth: 'clamp(50px, 12vw, 60px)',
                  minHeight: 'clamp(50px, 12vw, 60px)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  lineHeight: '1.2'
                }}>
                  <div style={{fontSize: 'clamp(1rem, 2.5vw, 1.2rem)'}}>10%</div>
                  <div style={{fontSize: 'clamp(0.6rem, 1.5vw, 0.7rem)'}}>OFF</div>
                </div>
                
                {/* Image with Overlay Gradient */}
                <div style={{position: 'relative', overflow: 'hidden'}}>
                  <img src={deal.image} alt={deal.name} className="combo-image" style={{
                    width: '100%',
                    height: 'clamp(180px, 45vw, 220px)',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} />
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '50%',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 100%)'
                  }}></div>
                </div>
                
                <div className="combo-details" style={{
                  padding: 'clamp(1rem, 3vw, 1.5rem)'
                }}>
                  <h3 className="combo-name" style={{
                    fontSize: 'clamp(1.1rem, 2.8vw, 1.3rem)',
                    fontWeight: '700',
                    color: '#1f2937',
                    marginBottom: 'clamp(8px, 2vw, 12px)',
                    lineHeight: '1.3'
                  }}>{deal.name}</h3>
              
                  {deal.items && deal.items.length > 0 && (
                    <ul className="combo-items" style={{
                      listStyle: 'none',
                      padding: 0,
                      marginBottom: 'clamp(12px, 3vw, 16px)',
                      background: '#fef3c7',
                      padding: 'clamp(10px, 2.5vw, 12px)',
                      borderRadius: 'clamp(6px, 1.5vw, 8px)',
                      borderLeft: '3px solid #fbbf24'
                    }}>
                      {deal.items.slice(0, 3).map((item, idx) => (
                        <li key={idx} style={{
                          fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
                          color: '#78716c',
                          marginBottom: 'clamp(4px, 1vw, 6px)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 'clamp(6px, 1.5vw, 8px)',
                          fontWeight: '500'
                        }}>
                          <span style={{color: '#dc2626', fontSize: 'clamp(0.9rem, 2.2vw, 1rem)'}}>✓</span> {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  
                  <div className="combo-price-section" style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 'clamp(12px, 3vw, 16px)',
                    padding: 'clamp(10px, 2.5vw, 12px)',
                    background: 'linear-gradient(135deg, #fef2f2, #fee2e2)',
                    borderRadius: 'clamp(6px, 1.5vw, 8px)',
                    border: '2px solid #fecaca'
                  }}>
                    <span className="combo-discounted-price" style={{
                      fontSize: 'clamp(1.3rem, 3.5vw, 1.6rem)',
                      fontWeight: '800',
                      color: '#dc2626'
                    }}>{deal.price} ৳</span>
                    <span className="combo-discount-badge" style={{
                      background: 'linear-gradient(135deg, #10b981, #059669)',
                      color: 'white',
                      padding: 'clamp(4px, 1vw, 6px) clamp(10px, 2.5vw, 14px)',
                      borderRadius: '50px',
                      fontSize: 'clamp(0.75rem, 2vw, 0.85rem)',
                      fontWeight: '700',
                      boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)'
                    }}>💰 Save 10%</span>
                  </div>
                  
                  <button 
                    className="combo-add-btn"
                    onClick={() => handleOpenModal(deal)}
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                      color: 'white',
                      padding: 'clamp(12px, 3vw, 16px)',
                      border: 'none',
                      borderRadius: 'clamp(8px, 2vw, 10px)',
                      fontSize: 'clamp(0.95rem, 2.5vw, 1.05rem)',
                      fontWeight: '700',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 'clamp(6px, 1.5vw, 8px)'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(135deg, #991b1b, #7f1d1d)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 16px rgba(220, 38, 38, 0.4)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(135deg, #dc2626, #991b1b)';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(220, 38, 38, 0.3)';
                    }}
                  >
                    <span style={{fontSize: 'clamp(1.1rem, 2.8vw, 1.3rem)'}}>🛒</span> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Menu Categories Section */}
      <section className="menu-section" style={{
        padding: 'clamp(2rem, 6vw, 4rem) clamp(1rem, 3vw, 2rem)',
        background: 'linear-gradient(to bottom, #fef2f2 0%, #fff 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative Background Elements */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '150px',
          height: '150px',
          background: 'radial-gradient(circle, rgba(220, 38, 38, 0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 10s ease-in-out infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '15%',
          right: '8%',
          width: '120px',
          height: '120px',
          background: 'radial-gradient(circle, rgba(251, 146, 60, 0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 12s ease-in-out infinite reverse'
        }}></div>
        
        <div style={{maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1}}>
          <div style={{textAlign: 'center', marginBottom: 'clamp(2rem, 4vw, 3rem)'}}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'clamp(8px, 2vw, 12px)',
              background: 'linear-gradient(135deg, #dc2626, #991b1b)',
              color: 'white',
              padding: 'clamp(6px, 1.5vw, 8px) clamp(12px, 3vw, 16px)',
              borderRadius: '50px',
              fontSize: 'clamp(0.75rem, 2vw, 0.85rem)',
              fontWeight: '700',
              marginBottom: 'clamp(8px, 2vw, 12px)',
              boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)'
            }}>
              <span style={{fontSize: 'clamp(1rem, 2.5vw, 1.2rem)'}}>🍽️</span> CATEGORIES
            </div>
            <h2 className="section-title" style={{
              fontSize: 'clamp(1.75rem, 5vw, 2.5rem)',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #dc2626, #991b1b)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: 'clamp(6px, 1.5vw, 8px)'
            }}>
              Explore Our Menu 🍕
            </h2>
            <p style={{
              fontSize: 'clamp(0.9rem, 2vw, 1rem)',
              color: '#78716c',
              fontWeight: '500'
            }}>Browse through our delicious categories and find your favorite!</p>
          </div>
          
          <div className="menu-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: 'clamp(1rem, 2.5vw, 1.5rem)',
            maxWidth: '1400px',
            margin: '0 auto'
          }}>
            {menuCategories.map((category, index) => (
              <Link 
                to={`/menu?category=${category.category}`}
                key={index} 
                className="menu-card"
                style={{
                  background: 'white',
                  borderRadius: 'clamp(12px, 3vw, 16px)',
                  padding: 'clamp(1.25rem, 3vw, 1.75rem)',
                  textDecoration: 'none',
                  transition: 'all 0.4s ease',
                  border: '2px solid #fee2e2',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 'clamp(8px, 2vw, 12px)',
                  textAlign: 'center'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(220, 38, 38, 0.2)';
                  e.currentTarget.style.borderColor = '#dc2626';
                  e.currentTarget.style.background = 'linear-gradient(135deg, #fef2f2, #white)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
                  e.currentTarget.style.borderColor = '#fee2e2';
                  e.currentTarget.style.background = 'white';
                }}
              >
                {/* Decorative Corner Element */}
                <div style={{
                  position: 'absolute',
                  top: '-20px',
                  right: '-20px',
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.1), transparent)',
                  borderRadius: '50%'
                }}></div>
                
                <div className="menu-icon" style={{
                  fontSize: 'clamp(2.5rem, 6vw, 3.5rem)',
                  marginBottom: 'clamp(4px, 1vw, 8px)',
                  transition: 'transform 0.3s ease',
                  filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'scale(1.2) rotate(10deg)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                }}>{category.icon}</div>
                
                <h3 className="menu-name" style={{
                  fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)',
                  fontWeight: '700',
                  color: '#1f2937',
                  margin: 0,
                  transition: 'color 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.color = '#dc2626';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.color = '#1f2937';
                }}>{category.name}</h3>
                
                {/* Hover Indicator */}
                <div style={{
                  width: '30px',
                  height: '3px',
                  background: 'linear-gradient(90deg, #dc2626, #991b1b)',
                  borderRadius: '2px',
                  transition: 'width 0.3s ease',
                  marginTop: 'clamp(2px, 0.5vw, 4px)'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.width = '60px';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.width = '30px';
                }}></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
 {/* Special Combo Offers Section */}
      {comboOffers.length > 0 && (
        <section className="combo-offers-section" style={{
          background: 'linear-gradient(135deg, #fef3c7 0%, #fef9e7 100%)',
          padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1rem, 3vw, 2rem)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative Background Elements */}
          <div style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '200px',
            height: '200px',
            background: 'radial-gradient(circle, rgba(251, 191, 36, 0.15), transparent)',
            borderRadius: '50%',
            pointerEvents: 'none'
          }}></div>
          <div style={{
            position: 'absolute',
            bottom: '-80px',
            left: '-80px',
            width: '250px',
            height: '250px',
            background: 'radial-gradient(circle, rgba(245, 158, 11, 0.1), transparent)',
            borderRadius: '50%',
            pointerEvents: 'none'
          }}></div>

          <div className="section-header" style={{
            textAlign: 'center',
            marginBottom: 'clamp(2rem, 4vw, 3rem)',
            position: 'relative',
            zIndex: 1
          }}>
            {/* Section Badge */}
            <div style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
              color: 'white',
              padding: 'clamp(0.35rem, 1vw, 0.5rem) clamp(1rem, 2.5vw, 1.5rem)',
              borderRadius: '50px',
              fontSize: 'clamp(0.75rem, 2vw, 0.875rem)',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: 'clamp(0.75rem, 2vw, 1rem)',
              boxShadow: '0 4px 15px rgba(251, 191, 36, 0.3)'
            }}>
              🎁 COMBO DEALS
            </div>
            
            <h2 className="section-title" style={{
              fontSize: 'clamp(1.75rem, 4.5vw, 2.75rem)',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
              textShadow: '0 2px 10px rgba(245, 158, 11, 0.1)'
            }}>
              Special Combo Offers
            </h2>
            
            <p style={{
              fontSize: 'clamp(0.9rem, 2.2vw, 1.05rem)',
              color: '#78716c',
              maxWidth: '600px',
              margin: '0 auto clamp(1rem, 2vw, 1.5rem)',
              lineHeight: 1.6
            }}>
              Get more for less with our exclusive combo packages!
            </p>

            <Link to="/menu?category=Special Combo Offer" className="view-all-link" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: 'clamp(0.9rem, 2.2vw, 1rem)',
              fontWeight: '600',
              color: '#f59e0b',
              textDecoration: 'none',
              padding: 'clamp(0.5rem, 1.5vw, 0.75rem) clamp(1rem, 2.5vw, 1.5rem)',
              border: '2px solid #fbbf24',
              borderRadius: '50px',
              transition: 'all 0.3s ease',
              background: 'white'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #fbbf24, #f59e0b)';
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(251, 191, 36, 0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'white';
              e.currentTarget.style.color = '#f59e0b';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              View All Combos →
            </Link>
          </div>

          <div className="combo-offers-grid combo-offers-grid-responsive" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'clamp(1.25rem, 3vw, 2rem)',
            position: 'relative',
            zIndex: 1
          }}>
            {comboOffers.slice(0, 4).map((combo, index) => (
              <div key={index} className="combo-offer-card" style={{
                background: 'white',
                borderRadius: 'clamp(12px, 2vw, 16px)',
                overflow: 'hidden',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                border: '2px solid transparent'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-12px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(245, 158, 11, 0.25)';
                e.currentTarget.style.borderColor = '#fbbf24';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.08)';
                e.currentTarget.style.borderColor = 'transparent';
              }}>
                {/* Image Container */}
                <div style={{
                  position: 'relative',
                  overflow: 'hidden',
                  height: 'clamp(180px, 25vw, 220px)',
                  background: 'linear-gradient(135deg, #fef3c7, #fef9e7)'
                }}>
                  {/* Combo Badges */}
                  <div style={{
                    position: 'absolute',
                    top: 'clamp(0.75rem, 2vw, 1rem)',
                    left: 'clamp(0.75rem, 2vw, 1rem)',
                    zIndex: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'clamp(0.4rem, 1vw, 0.5rem)'
                  }}>
                    
                    {combo.discount && (
                      <div style={{
                        background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                        color: 'white',
                        padding: 'clamp(0.35rem, 1vw, 0.5rem) clamp(0.75rem, 2vw, 1rem)',
                        borderRadius: '50px',
                        fontSize: 'clamp(0.7rem, 1.8vw, 0.8rem)',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        boxShadow: '0 4px 12px rgba(220, 38, 38, 0.4)'
                      }}>
                        💰 SAVE {combo.discount} BDT
                      </div>
                    )}
                  </div>

                  <img src={combo.image} alt={combo.name} className="combo-image" style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'scale(1.15) rotate(2deg)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                  }} />
                  
                  {/* Gradient Overlay */}
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '60%',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent)',
                    pointerEvents: 'none'
                  }}></div>
                </div>

                <div className="combo-details" style={{
                  padding: 'clamp(1rem, 2.5vw, 1.5rem)'
                }}>
                  <h3 className="combo-name" style={{
                    fontSize: 'clamp(1.1rem, 2.8vw, 1.3rem)',
                    fontWeight: '700',
                    color: '#1f2937',
                    marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                    lineHeight: 1.3,
                    minHeight: 'clamp(2.2rem, 5vw, 2.6rem)'
                  }}>{combo.name}</h3>
              
                  {combo.items && combo.items.length > 0 && (
                    <ul className="combo-items" style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: '0 0 clamp(0.75rem, 2vw, 1rem) 0',
                      fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                      color: '#6b7280'
                    }}>
                      {combo.items.slice(0, 3).map((item, idx) => (
                        <li key={idx} style={{
                          padding: 'clamp(0.25rem, 0.8vw, 0.35rem) 0',
                          paddingLeft: 'clamp(1.2rem, 2.5vw, 1.5rem)',
                          position: 'relative',
                          lineHeight: 1.5
                        }}>
                          <span style={{
                            position: 'absolute',
                            left: 0,
                            top: 'clamp(0.25rem, 0.8vw, 0.35rem)',
                            color: '#fbbf24',
                            fontWeight: '700'
                          }}>✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  
                  <div className="combo-price-section" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                    marginBottom: 'clamp(0.75rem, 2vw, 1rem)',
                    flexWrap: 'wrap'
                  }}>
                    {combo.originalPrice && (
                      <span className="combo-original-price" style={{
                        fontSize: 'clamp(0.85rem, 2.2vw, 1rem)',
                        color: '#9ca3af',
                        textDecoration: 'line-through',
                        fontWeight: '500'
                      }}>{combo.originalPrice} BDT</span>
                    )}
                    <span className="combo-discounted-price" style={{
                      fontSize: 'clamp(1.3rem, 3.5vw, 1.6rem)',
                      fontWeight: '800',
                      background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}>{combo.discountedPrice} BDT</span>
                  </div>
                  
                  <button 
                    className="combo-add-btn"
                    onClick={() => handleOpenModal(combo)}
                    style={{
                      width: '100%',
                      padding: 'clamp(0.7rem, 2vw, 0.9rem)',
                      background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                      color: 'white',
                      border: 'none',
                      borderRadius: 'clamp(8px, 1.5vw, 10px)',
                      fontSize: 'clamp(0.9rem, 2.2vw, 1rem)',
                      fontWeight: '700',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      boxShadow: '0 4px 12px rgba(251, 191, 36, 0.3)'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(135deg, #f59e0b, #d97706)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 8px 20px rgba(245, 158, 11, 0.4)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(135deg, #fbbf24, #f59e0b)';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(251, 191, 36, 0.3)';
                    }}
                  >
                    🛒 Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Customer Reviews Section */}
      {fiveStarReviews.length > 0 && (
        <section className="customer-reviews-section" style={{
          background: 'linear-gradient(135deg, #fef2f2 0%, #ffffff 100%)',
          padding: 'clamp(3rem, 6vw, 5rem) clamp(1rem, 3vw, 2rem)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative Background Elements */}
          <div style={{
            position: 'absolute',
            top: '-60px',
            left: '-60px',
            width: '220px',
            height: '220px',
            background: 'radial-gradient(circle, rgba(220, 38, 38, 0.08), transparent)',
            borderRadius: '50%',
            pointerEvents: 'none'
          }}></div>
          <div style={{
            position: 'absolute',
            bottom: '-80px',
            right: '-80px',
            width: '260px',
            height: '260px',
            background: 'radial-gradient(circle, rgba(153, 27, 27, 0.06), transparent)',
            borderRadius: '50%',
            pointerEvents: 'none'
          }}></div>

          <div style={{
            textAlign: 'center',
            marginBottom: 'clamp(2.5rem, 5vw, 3.5rem)',
            position: 'relative',
            zIndex: 1
          }}>
            {/* Section Badge */}
            <div style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #dc2626, #991b1b)',
              color: 'white',
              padding: 'clamp(0.35rem, 1vw, 0.5rem) clamp(1rem, 2.5vw, 1.5rem)',
              borderRadius: '50px',
              fontSize: 'clamp(0.75rem, 2vw, 0.875rem)',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: 'clamp(0.75rem, 2vw, 1rem)',
              boxShadow: '0 4px 15px rgba(220, 38, 38, 0.3)'
            }}>
              ⭐ 5-STAR REVIEWS
            </div>
            
            <h2 style={{
              fontSize: 'clamp(1.75rem, 4.5vw, 2.75rem)',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #dc2626, #991b1b)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
              textShadow: '0 2px 10px rgba(220, 38, 38, 0.1)'
            }}>
              What Our Happy Customers Say
            </h2>
            
            <p style={{
              fontSize: 'clamp(0.9rem, 2.2vw, 1.05rem)',
              color: '#78716c',
              maxWidth: '600px',
              margin: '0 auto clamp(1rem, 2vw, 1.5rem)',
              lineHeight: 1.6
            }}>
              Join thousands of satisfied customers who love our food!
            </p>

            <Link to="/reviews" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: 'clamp(0.9rem, 2.2vw, 1rem)',
              fontWeight: '600',
              color: '#dc2626',
              textDecoration: 'none',
              padding: 'clamp(0.5rem, 1.5vw, 0.75rem) clamp(1rem, 2.5vw, 1.5rem)',
              border: '2px solid #dc2626',
              borderRadius: '50px',
              transition: 'all 0.3s ease',
              background: 'white'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #dc2626, #991b1b)';
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(220, 38, 38, 0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'white';
              e.currentTarget.style.color = '#dc2626';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              View All Reviews →
            </Link>
          </div>

          {/* Reviews Grid */}
          <div className="reviews-grid-home" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'clamp(1.5rem, 3vw, 2rem)',
            position: 'relative',
            zIndex: 1,
            maxWidth: '1400px',
            margin: '0 auto'
          }}>
            {fiveStarReviews.map((review, index) => (
              <div key={index} className="review-card-home" style={{
                background: 'linear-gradient(to bottom, #ffffff, #fefefe)',
                borderRadius: 'clamp(16px, 3vw, 20px)',
                padding: '0',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                border: '1px solid #f3f4f6',
                overflow: 'hidden'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-12px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 20px 50px rgba(220, 38, 38, 0.25)';
                e.currentTarget.style.borderColor = '#fecaca';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.12)';
                e.currentTarget.style.borderColor = '#f3f4f6';
              }}>
                {/* Card Header with Gradient */}
                <div style={{
                  background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                  padding: 'clamp(1.25rem, 3vw, 1.75rem)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {/* Decorative circle */}
                  <div style={{
                    position: 'absolute',
                    top: '-20px',
                    right: '-20px',
                    width: '80px',
                    height: '80px',
                    background: 'radial-gradient(circle, rgba(255,255,255,0.15), transparent)',
                    borderRadius: '50%'
                  }}></div>

                  {/* 5 Star Rating */}
                  <div style={{
                    display: 'flex',
                    gap: '0.3rem',
                    color: '#fbbf24',
                    fontSize: 'clamp(1.1rem, 2.8vw, 1.3rem)',
                    marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>

                  {/* Quote Icon */}
                  <div style={{
                    fontSize: 'clamp(2.5rem, 5vw, 3rem)',
                    color: 'rgba(255,255,255,0.3)',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    <FaQuoteLeft />
                  </div>
                </div>

                {/* Card Body */}
                <div style={{
                  padding: 'clamp(1.5rem, 3vw, 2rem)'
                }}>
                  {/* Review Text */}
                  <p style={{
                    fontSize: 'clamp(0.95rem, 2.3vw, 1.05rem)',
                    color: '#374151',
                    lineHeight: 1.8,
                    marginBottom: 'clamp(1.25rem, 3vw, 1.75rem)',
                    fontStyle: 'italic',
                    minHeight: 'clamp(4rem, 10vw, 5rem)',
                    display: '-webkit-box',
                    WebkitLineClamp: 4,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    "{review.review}"
                  </p>

                  {/* User Info Section */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'clamp(0.75rem, 2vw, 1rem)',
                    paddingTop: 'clamp(1rem, 2.5vw, 1.5rem)',
                    borderTop: '2px solid #fee2e2'
                  }}>
                    {review.userPhoto ? (
                      <img
                        src={review.userPhoto}
                        alt={review.userName}
                        style={{
                          width: 'clamp(55px, 13vw, 65px)',
                          height: 'clamp(55px, 13vw, 65px)',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          border: '3px solid #dc2626',
                          boxShadow: '0 4px 12px rgba(220, 38, 38, 0.2)'
                        }}
                      />
                    ) : (
                      <div style={{
                        width: 'clamp(55px, 13vw, 65px)',
                        height: 'clamp(55px, 13vw, 65px)',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: 'clamp(1.5rem, 4vw, 1.8rem)',
                        border: '3px solid #dc2626',
                        boxShadow: '0 4px 12px rgba(220, 38, 38, 0.2)'
                      }}>
                        <FaUser />
                      </div>
                    )}
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        fontSize: 'clamp(1.05rem, 2.6vw, 1.25rem)',
                        fontWeight: '700',
                        color: '#111827',
                        marginBottom: 'clamp(0.2rem, 0.5vw, 0.3rem)',
                        lineHeight: 1.2
                      }}>
                        {review.userName}
                      </h3>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}>
                        <span style={{
                          fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                          color: '#dc2626',
                          fontWeight: '600'
                        }}>
                          Verified Customer
                        </span>
                        <span style={{
                          width: '4px',
                          height: '4px',
                          borderRadius: '50%',
                          background: '#d1d5db'
                        }}></span>
                        <p style={{
                          fontSize: 'clamp(0.75rem, 1.8vw, 0.85rem)',
                          color: '#9ca3af',
                          margin: 0
                        }}>
                          {new Date(review.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer Badge */}
                <div style={{
                  position: 'absolute',
                  top: 'clamp(1rem, 2vw, 1.5rem)',
                  right: 'clamp(1rem, 2vw, 1.5rem)',
                  background: 'rgba(251, 191, 36, 0.9)',
                  color: 'white',
                  padding: 'clamp(0.3rem, 1vw, 0.4rem) clamp(0.6rem, 1.5vw, 0.8rem)',
                  borderRadius: '50px',
                  fontSize: 'clamp(0.65rem, 1.6vw, 0.75rem)',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                  zIndex: 2
                }}>
                  ⭐ 5 STAR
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
