import { useState, useEffect, useContext } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { AuthContext } from '../../provider/AuthProvider'
import Swal from 'sweetalert2'
import './Menu.css'
import useMenu from '../../Hooks/useMenu'
import useAdmin from '../../Hooks/useAdmin'
import { useCart } from '../../Context/CartContext'
import AddToCartModal from '../AddToCartModal/AddToCartModal'

const Menu = () => {
  const [menu, loading] = useMenu()
  const [searchParams] = useSearchParams()
  const categoryFromUrl = searchParams.get('category')
  const { addToCart } = useCart()
  const { user } = useContext(AuthContext)
  const [isAdmin] = useAdmin()
  const navigate = useNavigate()
  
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
          <div className="search-container">
            <input
              type="text"
              placeholder="Search for pizza, burger, pasta..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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
                    <div key={`${item.name}-${index}`} className={`menu-item-card ${isSpecialCombo ? 'combo-card' : ''}`}>
                      {isSpecialCombo && <div className="combo-badge">Special Offer</div>}
                      <img src={item.image} alt={item.name} className="item-image" />
                      <div className="item-details">
                        <h3 className="item-name">{item.name}</h3>
                        
                        
                        {/* Combo Items List */}
                        {isSpecialCombo && item.items && item.items.length > 0 && (
                          <ul className="combo-items-list">
                            {item.items.map((comboItem, idx) => (
                              <li key={idx}>{comboItem}</li>
                            ))}
                          </ul>
                        )}
                        
                        {/* Size Selection for Pizza */}
                        {item.hasSizes && (
                          <div className="size-selector">
                            {Object.keys(item.prices).map(size => (
                              <button
                                key={size}
                                className={`size-btn ${currentSize === size ? 'active' : ''}`}
                                onClick={() => handleSizeChange(item.name, size)}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                        )}
                        
                        <div className="item-footer">
                          {isSpecialCombo && item.originalPrice && item.discountedPrice ? (
                            <div className="price-container">
                              <span className="original-price">{item.originalPrice} BDT</span>
                              <span className="item-price">{item.discountedPrice} BDT</span>
                              {item.discount && (
                                <span className="discount-badge">Save {item.discount} BDT</span>
                              )}
                            </div>
                          ) : (
                            <span className="item-price">{currentPrice} BDT</span>
                          )}
                          <button className="add-btn" onClick={() => handleOpenModal(item)}>Add</button>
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
