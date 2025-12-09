import { Link } from 'react-router-dom'
import { useCart } from '../../Context/CartContext'
import './Cart.css'

const Cart = () => {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart, getCartTotal } = useCart()
  
  const deliveryFee = 50
  const subtotal = getCartTotal()
  const total = subtotal + (cartItems.length > 0 ? deliveryFee : 0)


  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1 className="cart-title">Your Shopping Cart</h1>
        
        {/* Empty Cart State */}
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2 className="empty-cart-title">Your cart is empty</h2>
            <p className="empty-cart-text">Looks like you haven't added any delicious food yet.</p>
            <Link to="/menu" className="browse-menu-btn">Browse Full Menu</Link>
          </div>
        ) : (
          <div className="cart-content">
            {/* Cart Items Table */}
            <div className="cart-items-section">
              <div className="cart-table-header">
                <div className="header-product">PRODUCT</div>
                <div className="header-quantity">QUANTITY</div>
                <div className="header-total">TOTAL</div>
              </div>
              
              <div className="cart-items-list">
                {cartItems.map((item, index) => (
                  <div key={index} className="cart-item-row">
                    <div className="cart-product">
                      <img src={item.image} alt={item.name} className="cart-product-image" />
                      <div className="cart-product-info">
                        <h3 className="cart-product-name">
                          {item.name}{item.size && ` - ${item.size}`}
                        </h3>
                        <button 
                          className="cart-remove-btn"
                          onClick={() => removeFromCart(item.name, item.size)}
                        >
                          🗑 Remove
                        </button>
                      </div>
                    </div>
                    
                    <div className="cart-quantity-control">
                      <button 
                        className="cart-qty-btn"
                        onClick={() => decreaseQuantity(item.name, item.size)}
                      >
                        -
                      </button>
                      <span className="cart-qty-number">{item.quantity}</span>
                      <button 
                        className="cart-qty-btn"
                        onClick={() => increaseQuantity(item.name, item.size)}
                      >
                        +
                      </button>
                    </div>
                    
                    <div className="cart-total-price">
                      {item.price * item.quantity} BDT
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Cart Summary */}
            <div className="cart-summary-box">
              <h3 className="summary-title">Order Summary</h3>
              
              <div className="summary-details">
                <div className="summary-line">
                  <span className="summary-label">Subtotal</span>
                  <span className="summary-value">{subtotal} BDT</span>
                </div>
                <div className="summary-line">
                  <span className="summary-label">Delivery Fee ⓘ</span>
                  <span className="summary-note">Calculated at checkout</span>
                </div>
                
                <div className="coupon-section">
                  <label className="coupon-label">COUPON CODE</label>
                  <div className="coupon-input-group">
                    <input 
                      type="text" 
                      placeholder="Enter code" 
                      className="coupon-input"
                    />
                    <button className="coupon-apply-btn">Apply</button>
                  </div>
                </div>
                
                <div className="summary-total-section">
                  <div className="summary-total-amount">{subtotal} BDT</div>
                  <div className="summary-total-label">
                    Total Amount <span className="excl-delivery">(Excl. delivery)</span>
                  </div>
                </div>
              </div>
              
              <Link to="/checkout" className="proceed-checkout-btn">
                Proceed to Checkout →
              </Link>
              
              <Link to="/menu" className="continue-shopping-link">
                or Continue Shopping
              </Link>
              
              <div className="delivery-estimate">
                🕐 Est. Delivery: 30-45 mins
              </div>
            </div>
          </div>
        )}
        
       
      </div>
    </div>
  )
}

export default Cart
