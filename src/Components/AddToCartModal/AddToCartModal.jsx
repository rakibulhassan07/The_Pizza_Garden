import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../provider/AuthProvider'
import useAdmin from '../../Hooks/useAdmin'
import Swal from 'sweetalert2'
import './AddToCartModal.css'

const AddToCartModal = ({ item, selectedSize, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1)
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)
  const [isAdmin] = useAdmin()
  
  const currentPrice = item.hasSizes 
    ? item.prices[selectedSize] 
    : (item.discountedPrice || item.price)
  const total = currentPrice * quantity

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  const handleIncrease = () => {
    setQuantity(quantity + 1)
  }

  const handleAddToCart = () => {
    if (user && isAdmin) {
      onClose()
      Swal.fire({
        icon: 'info',
        title: 'Admin Account',
        text: 'Admins cannot add items to cart. This feature is for customers only.',
        confirmButtonColor: '#dc2626'
      })
      return
    }
    onAddToCart(quantity)
    onClose()
    navigate('/cart')
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <h2 className="modal-title">
          {item.name}{selectedSize && ` - ${selectedSize}`}
        </h2>
        
        <p className="modal-subtitle">This item has no options.</p>
        
        <div className="modal-quantity-section">
          <label className="quantity-label">Quantity:</label>
          <div className="quantity-controls">
            <button className="quantity-btn" onClick={handleDecrease}>-</button>
            <input 
              type="number" 
              value={quantity} 
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="quantity-input"
              min="1"
            />
            <button className="quantity-btn" onClick={handleIncrease}>+</button>
          </div>
        </div>
        
        <button className="modal-add-btn" onClick={handleAddToCart}>
          Add to Cart (Total: {total})
        </button>
      </div>
    </div>
  )
}

export default AddToCartModal
