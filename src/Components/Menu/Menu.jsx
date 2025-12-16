import { useState, useEffect, useContext } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AuthContext } from '../../provider/AuthProvider'
import Swal from 'sweetalert2'
import './Menu.css'
import useMenu from '../../Hooks/useMenu'
import useAdmin from '../../Hooks/useAdmin'
import { useCart } from '../../Context/CartContext'
import AddToCartModal from '../AddToCartModal/AddToCartModal'
import { FaSearch, FaShoppingCart } from 'react-icons/fa'

const Menu = () => {
  const [menu, loading] = useMenu()
  const [searchParams] = useSearchParams()
  const categoryFromUrl = searchParams.get('category')
  const { addToCart } = useCart()
  const { user } = useContext(AuthContext)
  const [isAdmin] = useAdmin()
  
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSizes, setSelectedSizes] = useState({}) // Track selected size for each pizza
  const [modalItem, setModalItem] = useState(null) // Track item for modal

  // Set category from URL parameter
  useEffect(() => {
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl)
    }
  }, [categoryFromUrl])

  const categories = [
    'All Categories',
    'Special Combo Offer',
    'Pizza',
    'Pasta',
    'Chowmeine',
    'Salad',
    'Burger',
    'Sandwich',
    'Shawarma',
    'Momos',
    'Wings',
    'Lollipop',
    'Fry',
    'Nachos',
    'Meat Box',
    'Smoothie',
    'Drinks',
    'Soup',
    'Combo Offer'
  ]

  const handleSizeChange = (itemName, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [itemName]: size
    }))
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
    const currentSize = selectedSizes[item.name] || (item.hasSizes ? '8"' : null)
    // Handle price for combo offers with discountedPrice, regular items with hasSizes, or standard price
    const currentPrice = item.hasSizes 
      ? item.prices[currentSize] 
      : (item.discountedPrice || item.price)
    
    const cartItem = {
      name: item.name,
      price: currentPrice,
      size: currentSize,
      image: item.image,
      category: item.category
    }
    
    // Add multiple items based on quantity
    for (let i = 0; i < quantity; i++) {
      addToCart(cartItem)
    }
  }

  // Show loading state
  if (loading) {
    return (
      <div className="menu-page">
        <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-cream-50 to-orange-50">
          <div className="relative">
            {/* Spinning Pizza Icon */}
            <div className="w-20 h-20 border-8 border-red-200 border-t-red-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl">&#127829;</span>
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

  const filteredItems = menu.filter(item => {
    const matchesCategory = selectedCategory === 'All Categories' || item.category === selectedCategory
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = []
    }
    acc[item.category].push(item)
    return acc
  }, {})

  return (
    <div className="menu-page">
      {/* Hero Section */}
      <section className="menu-hero" style={{
        background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
        padding: 'clamp(3rem, 6vw, 4rem) clamp(1rem, 3vw, 2rem)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative Elements */}
        <div style={{
          position: 'absolute',
          top: '-60px',
          right: '-60px',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.1), transparent)',
          borderRadius: '50%'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-80px',
          left: '-80px',
          width: '250px',
          height: '250px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.08), transparent)',
          borderRadius: '50%'
        }}></div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(255,255,255,0.2)',
            padding: 'clamp(0.35rem, 1vw, 0.5rem) clamp(1rem, 2.5vw, 1.5rem)',
            borderRadius: '50px',
            marginBottom: 'clamp(0.75rem, 2vw, 1rem)',
            fontSize: 'clamp(0.75rem, 2vw, 0.875rem)',
            fontWeight: '700',
            color: 'white',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>
            &#127829; Our Menu
          </div>
          
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: '800',
            color: 'white',
            marginBottom: 'clamp(0.75rem, 2vw, 1rem)',
            textShadow: '0 2px 10px rgba(0,0,0,0.2)'
          }}>
            Delicious Food Menu
          </h1>
          
          <p style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
            color: 'rgba(255,255,255,0.95)',
            maxWidth: '700px',
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            Explore our wide variety of pizzas, burgers, pasta, and more!
          </p>
        </div>
      </section>

      <div className="menu-container">
        {/* Sidebar Categories */}
        <aside className="menu-sidebar">
          <h3 className="sidebar-title">Categories</h3>
          <ul className="category-list">
            {categories.map((category, index) => (
              <li
                key={index}
                className={`category-item ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Menu Content */}
        <main className="menu-content">
          {/* Search Bar */}
          <div className="search-container" style={{
            position: 'relative',
            marginBottom: 'clamp(2rem, 4vw, 2.5rem)'
          }}>
            <FaSearch style={{
              position: 'absolute',
              left: 'clamp(1rem, 2.5vw, 1.25rem)',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#9ca3af',
              fontSize: 'clamp(1rem, 2.5vw, 1.1rem)'
            }} />
            <input
              type="text"
              placeholder="Search for pizza, burger, pasta..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                paddingLeft: 'clamp(3rem, 6vw, 3.5rem)'
              }}
            />
          </div>

          {/* Menu Items by Category */}
          {Object.entries(groupedItems).map(([category, items]) => (
            <section key={category} className="category-section">
              <h2 className="category-heading">{category}</h2>
              <div className="menu-items-grid">
                {items.map((item, index) => {
                  const currentSize = selectedSizes[item.name] || (item.hasSizes ? '8"' : null)
                  const currentPrice = item.hasSizes ? item.prices[currentSize] : (item.discountedPrice || item.price)
                  const isSpecialCombo = item.category === 'Special Combo Offer'
                  
                  return (
                    <div key={`${item.name}-${index}`} className={`menu-item-card ${isSpecialCombo ? 'combo-card' : ''}`} style={{
                      background: 'white',
                      borderRadius: 'clamp(12px, 2vw, 16px)',
                      overflow: 'hidden',
                      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      border: '2px solid #f3f4f6',
                      position: 'relative'
                    }}>
                      {isSpecialCombo && (
                        <div className="combo-badge" style={{
                          position: 'absolute',
                          top: 'clamp(0.75rem, 2vw, 1rem)',
                          left: 'clamp(0.75rem, 2vw, 1rem)',
                          background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                          color: 'white',
                          padding: 'clamp(0.35rem, 1vw, 0.5rem) clamp(0.75rem, 2vw, 1rem)',
                          borderRadius: '50px',
                          fontSize: 'clamp(0.7rem, 1.8vw, 0.8rem)',
                          fontWeight: '700',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          zIndex: 2,
                          boxShadow: '0 4px 12px rgba(251, 191, 36, 0.4)'
                        }}>&#127873; Special</div>
                      )}
                      <div style={{
                        position: 'relative',
                        overflow: 'hidden',
                        height: 'clamp(200px, 28vw, 240px)',
                        background: 'linear-gradient(135deg, #fef3c7, #fef9e7)'
                      }}>
                        <img src={item.image} alt={item.name} className="item-image" style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.5s ease'
                        }} />
                        <div style={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: '50%',
                          background: 'linear-gradient(to top, rgba(0,0,0,0.2), transparent)',
                          pointerEvents: 'none'
                        }}></div>
                      </div>
                      <div className="item-details" style={{
                        padding: 'clamp(1.25rem, 3vw, 1.75rem)'
                      }}>
                        <h3 className="item-name" style={{
                          fontSize: 'clamp(1.05rem, 2.5vw, 1.2rem)',
                          fontWeight: '700',
                          color: '#1f2937',
                          marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                          lineHeight: 1.3,
                          minHeight: 'clamp(2.1rem, 5vw, 2.4rem)'
                        }}>{item.name}</h3>
                        
                        
                        {/* Combo Items List */}
                        {isSpecialCombo && item.items && item.items.length > 0 && (
                          <ul className="combo-items-list" style={{
                            listStyle: 'none',
                            padding: 0,
                            margin: '0 0 clamp(0.75rem, 2vw, 1rem) 0',
                            fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                            color: '#6b7280'
                          }}>
                            {item.items.map((comboItem, idx) => (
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
                                {comboItem}
                              </li>
                            ))}
                          </ul>
                        )}
                        
                        {/* Size Selection for Pizza */}
                        {item.hasSizes && (
                          <div className="size-selector" style={{
                            display: 'flex',
                            gap: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                            marginBottom: 'clamp(1rem, 2vw, 1.25rem)'
                          }}>
                            {Object.keys(item.prices).map(size => (
                              <button
                                key={size}
                                className={`size-btn ${currentSize === size ? 'active' : ''}`}
                                onClick={() => handleSizeChange(item.name, size)}
                                style={{
                                  flex: 1,
                                  padding: 'clamp(0.5rem, 1.5vw, 0.65rem)',
                                  border: currentSize === size ? '2px solid #dc2626' : '2px solid #e5e7eb',
                                  background: currentSize === size ? '#dc2626' : 'white',
                                  color: currentSize === size ? 'white' : '#4b5563',
                                  borderRadius: 'clamp(6px, 1.5vw, 8px)',
                                  fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
                                  fontWeight: '700',
                                  cursor: 'pointer',
                                  transition: 'all 0.3s ease',
                                  textAlign: 'center'
                                }}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                        )}
                        
                        <div className="item-footer" style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginTop: 'auto',
                          gap: 'clamp(0.75rem, 2vw, 1rem)'
                        }}>
                          {isSpecialCombo && item.originalPrice && item.discountedPrice ? (
                            <div className="price-container" style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 'clamp(0.25rem, 0.8vw, 0.35rem)'
                            }}>
                              <span className="original-price" style={{
                                fontSize: 'clamp(0.85rem, 2.2vw, 1rem)',
                                color: '#9ca3af',
                                textDecoration: 'line-through',
                                fontWeight: '500'
                              }}>{item.originalPrice} BDT</span>
                              <span className="item-price" style={{
                                fontSize: 'clamp(1.2rem, 3vw, 1.5rem)',
                                fontWeight: '800',
                                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                              }}>{item.discountedPrice} BDT</span>
                              {item.discount && (
                                <span className="discount-badge" style={{
                                  display: 'inline-block',
                                  background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                                  color: 'white',
                                  padding: 'clamp(0.2rem, 0.8vw, 0.3rem) clamp(0.5rem, 1.5vw, 0.7rem)',
                                  borderRadius: '50px',
                                  fontSize: 'clamp(0.7rem, 1.8vw, 0.8rem)',
                                  fontWeight: '700',
                                  textTransform: 'uppercase'
                                }}>Save {item.discount} BDT</span>
                              )}
                            </div>
                          ) : (
                            <span className="item-price" style={{
                              fontSize: 'clamp(1.2rem, 3vw, 1.5rem)',
                              fontWeight: '800',
                              background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent'
                            }}>{currentPrice} BDT</span>
                          )}
                          <button className="add-btn" onClick={() => handleOpenModal(item)} style={{
                            padding: 'clamp(0.65rem, 2vw, 0.85rem) clamp(1.25rem, 3vw, 1.75rem)',
                            background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                            color: 'white',
                            border: 'none',
                            borderRadius: 'clamp(8px, 1.5vw, 10px)',
                            fontSize: 'clamp(0.9rem, 2.2vw, 1rem)',
                            fontWeight: '700',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'clamp(0.35rem, 1vw, 0.5rem)',
                            boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)',
                            whiteSpace: 'nowrap'
                          }}>
                            <FaShoppingCart style={{ fontSize: 'clamp(0.85rem, 2vw, 1rem)' }} />
                            Add
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          ))}

          {filteredItems.length === 0 && (
            <div className="no-results">
              <p>No items found matching your search.</p>
            </div>
          )}
        </main>
      </div>
      
      {/* Add to Cart Modal */}
      {modalItem && (
        <AddToCartModal
          item={modalItem}
          selectedSize={selectedSizes[modalItem.name] || (modalItem.hasSizes ? '8"' : null)}
          onClose={handleCloseModal}
          onAddToCart={(quantity) => handleAddToCart(modalItem, quantity)}
        />
      )}
    </div>
  )
}

export default Menu
