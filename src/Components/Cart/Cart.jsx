import { Link } from 'react-router-dom'
import { useCart } from '../../Context/CartContext'
import './Cart.css'

const Cart = () => {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart, getCartTotal } = useCart()
  
  const subtotal = getCartTotal()
  const total = subtotal


  return (
    <div className="cart-page">
      <div className="cart-container">
        <div style={{textAlign: 'center', marginBottom: 'clamp(20px, 4vw, 30px)'}}>
          <div style={{display: 'inline-block', padding: 'clamp(8px, 2vw, 12px) clamp(16px, 3vw, 24px)', background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)', borderRadius: '50px', marginBottom: 'clamp(10px, 2vw, 15px)', boxShadow: '0 4px 15px rgba(220, 38, 38, 0.3)'}}>
            <span style={{fontSize: 'clamp(1.5rem, 4vw, 2rem)'}}>🛒</span>
          </div>
          <h1 className="cart-title" style={{fontSize: 'clamp(1.5rem, 5vw, 2.2rem)', fontWeight: '700', background: 'linear-gradient(135deg, #dc2626, #991b1b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 'clamp(6px, 1.5vw, 8px)'}}>Your Shopping Cart</h1>
          <p style={{color: '#6b7280', fontSize: 'clamp(0.875rem, 2vw, 1rem)', fontWeight: '500'}}>Review your items and proceed to checkout 🍕</p>
        </div>
        
        {/* Empty Cart State */}
        {cartItems.length === 0 ? (
          <div className="empty-cart" style={{background: 'white', borderRadius: 'clamp(12px, 3vw, 16px)', padding: 'clamp(2rem, 6vw, 4rem)', boxShadow: '0 4px 20px rgba(220, 38, 38, 0.1)', border: '2px solid #fee2e2'}}>
            <div className="empty-cart-icon" style={{fontSize: 'clamp(4rem, 10vw, 6rem)', marginBottom: 'clamp(1rem, 3vw, 1.5rem)'}}>🛒</div>
            <h2 className="empty-cart-title" style={{fontSize: 'clamp(1.3rem, 4vw, 1.75rem)', color: '#1f2937', marginBottom: 'clamp(0.75rem, 2vw, 1rem)'}}>Your cart is empty</h2>
            <p className="empty-cart-text" style={{color: '#6b7280', fontSize: 'clamp(0.9rem, 2.5vw, 1rem)', marginBottom: 'clamp(1.5rem, 4vw, 2rem)'}}>Looks like you haven't added any delicious food yet.</p>
            <Link to="/menu" className="browse-menu-btn" style={{display: 'inline-flex', alignItems: 'center', gap: 'clamp(6px, 1.5vw, 8px)', background: 'linear-gradient(135deg, #dc2626, #991b1b)', color: 'white', padding: 'clamp(12px, 2.5vw, 14px) clamp(24px, 4vw, 32px)', borderRadius: 'clamp(8px, 2vw, 10px)', textDecoration: 'none', fontWeight: '600', fontSize: 'clamp(0.95rem, 2.5vw, 1rem)', boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)', transition: 'all 0.3s ease'}}>
              <span style={{fontSize: 'clamp(1.2rem, 3vw, 1.4rem)'}}>🍕</span> Browse Full Menu
            </Link>
          </div>
        ) : (
          <div className="cart-content">
            {/* Cart Items Table */}
            <div className="cart-items-section" style={{background: 'white', borderRadius: 'clamp(12px, 3vw, 16px)', padding: 'clamp(1rem, 3vw, 1.5rem)', boxShadow: '0 4px 20px rgba(220, 38, 38, 0.1)', border: '2px solid #fee2e2'}}>
              <div className="cart-table-header" style={{background: 'linear-gradient(135deg, #dc2626, #991b1b)', color: 'white', padding: 'clamp(12px, 2.5vw, 16px)', borderRadius: 'clamp(8px, 2vw, 10px)', marginBottom: 'clamp(1rem, 2.5vw, 1.5rem)', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 'clamp(0.5rem, 2vw, 1rem)', fontWeight: '700', fontSize: 'clamp(0.75rem, 2vw, 0.875rem)'}}>
                <div className="header-product">PRODUCT</div>
                <div className="header-quantity" style={{textAlign: 'center'}}>QUANTITY</div>
                <div className="header-total" style={{textAlign: 'right'}}>TOTAL</div>
              </div>
              
              <div className="cart-items-list">
                {cartItems.map((item, index) => (
                  <div key={index} className="cart-item-row" style={{padding: 'clamp(12px, 2.5vw, 16px)', background: index % 2 === 0 ? '#fef2f2' : 'white', borderRadius: 'clamp(8px, 2vw, 10px)', marginBottom: 'clamp(10px, 2vw, 12px)', border: '1px solid #fee2e2', transition: 'all 0.3s ease'}}>
                    <div className="cart-product">
                      <img src={item.image} alt={item.name} className="cart-product-image" style={{width: 'clamp(60px, 15vw, 80px)', height: 'clamp(60px, 15vw, 80px)', objectFit: 'cover', borderRadius: 'clamp(8px, 2vw, 10px)', border: '2px solid #fee2e2'}} />
                      <div className="cart-product-info">
                        <h3 className="cart-product-name" style={{fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)', fontWeight: '600', color: '#1f2937', marginBottom: 'clamp(6px, 1.5vw, 8px)'}}>
                          {item.name}{item.size && ` - ${item.size}`}
                        </h3>
                        <p style={{fontSize: 'clamp(0.85rem, 2vw, 0.95rem)', color: '#6b7280', marginBottom: 'clamp(6px, 1.5vw, 8px)'}}>Price: <strong style={{color: '#dc2626'}}>{item.price} ৳</strong></p>
                        <button 
                          className="cart-remove-btn"
                          onClick={() => removeFromCart(item.name, item.size)}
                          style={{display: 'inline-flex', alignItems: 'center', gap: 'clamp(4px, 1vw, 6px)', background: '#fee2e2', color: '#dc2626', padding: 'clamp(4px, 1vw, 6px) clamp(8px, 2vw, 12px)', borderRadius: 'clamp(4px, 1vw, 6px)', border: '1px solid #fecaca', fontSize: 'clamp(0.8rem, 2vw, 0.85rem)', fontWeight: '500', cursor: 'pointer', transition: 'all 0.2s ease'}}
                        >
                          🗑 Remove
                        </button>
                      </div>
                    </div>
                    
                    <div className="cart-quantity-control" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'clamp(6px, 1.5vw, 8px)'}}>
                      <button 
                        className="cart-qty-btn"
                        onClick={() => decreaseQuantity(item.name, item.size)}
                        style={{width: 'clamp(32px, 8vw, 40px)', height: 'clamp(32px, 8vw, 40px)', background: 'linear-gradient(135deg, #dc2626, #991b1b)', color: 'white', border: 'none', borderRadius: 'clamp(6px, 1.5vw, 8px)', fontSize: 'clamp(1rem, 3vw, 1.2rem)', fontWeight: '700', cursor: 'pointer', transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', justifyContent: 'center'}}
                      >
                        -
                      </button>
                      <span className="cart-qty-number" style={{fontSize: 'clamp(1rem, 2.5vw, 1.1rem)', fontWeight: '700', color: '#1f2937', minWidth: 'clamp(30px, 8vw, 40px)', textAlign: 'center'}}>{item.quantity}</span>
                      <button 
                        className="cart-qty-btn"
                        onClick={() => increaseQuantity(item.name, item.size)}
                        style={{width: 'clamp(32px, 8vw, 40px)', height: 'clamp(32px, 8vw, 40px)', background: 'linear-gradient(135deg, #dc2626, #991b1b)', color: 'white', border: 'none', borderRadius: 'clamp(6px, 1.5vw, 8px)', fontSize: 'clamp(1rem, 3vw, 1.2rem)', fontWeight: '700', cursor: 'pointer', transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', justifyContent: 'center'}}
                      >
                        +
                      </button>
                    </div>
                    
                    <div className="cart-total-price" style={{fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', fontWeight: '700', color: '#dc2626', textAlign: 'right', display: 'flex', alignItems: 'center', justifyContent: 'flex-end'}}>
                      {item.price * item.quantity} ৳
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Cart Summary */}
            <div className="cart-summary-box" style={{background: 'white', borderRadius: 'clamp(12px, 3vw, 16px)', boxShadow: '0 8px 24px rgba(220, 38, 38, 0.15)', border: '2px solid #fee2e2', overflow: 'hidden'}}>
              <h3 className="summary-title" style={{background: 'linear-gradient(135deg, #dc2626, #991b1b)', color: 'white', padding: 'clamp(15px, 3vw, 20px)', margin: '0 0 clamp(15px, 3vw, 20px) 0', display: 'flex', alignItems: 'center', gap: 'clamp(8px, 2vw, 10px)', fontSize: 'clamp(1.1rem, 3vw, 1.3rem)', fontWeight: '700'}}>
                <span style={{fontSize: 'clamp(1.3rem, 3.5vw, 1.5rem)'}}>🧾</span> Order Summary
              </h3>
              
              <div className="summary-details" style={{padding: '0 clamp(15px, 3vw, 20px) clamp(15px, 3vw, 20px)'}}>
                <div className="summary-line" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'clamp(8px, 2vw, 10px) 0', fontSize: 'clamp(0.9rem, 2.5vw, 1rem)'}}>
                  <span className="summary-label" style={{fontWeight: '500', color: '#6b7280'}}>Subtotal</span>
                  <span className="summary-value" style={{fontWeight: '700', color: '#1f2937', fontSize: 'clamp(1rem, 2.5vw, 1.1rem)'}}>{subtotal} ৳</span>
                </div>
                
                <div className="summary-line" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px dashed #e5e7eb', paddingTop: 'clamp(8px, 2vw, 10px)', marginTop: 'clamp(8px, 2vw, 10px)', padding: 'clamp(8px, 2vw, 10px) 0'}}>
                  <span className="summary-label" style={{fontSize: 'clamp(0.85rem, 2vw, 0.9rem)', fontWeight: '500', color: '#6b7280'}}>Delivery Fee</span>
                  <span className="summary-note" style={{fontSize: 'clamp(0.8rem, 2vw, 0.85rem)', color: '#9ca3af', fontStyle: 'italic'}}>Confirmed at checkout</span>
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
                
                <div className="summary-total-section" style={{background: 'linear-gradient(135deg, #fef2f2, #fee2e2)', padding: 'clamp(12px, 3vw, 16px)', borderRadius: 'clamp(8px, 2vw, 10px)', marginTop: 'clamp(12px, 3vw, 16px)', marginBottom: 'clamp(12px, 3vw, 16px)', border: '2px solid #fecaca'}}>
                  <div className="summary-total-label" style={{fontSize: 'clamp(0.85rem, 2vw, 0.9rem)', color: '#6b7280', marginBottom: 'clamp(4px, 1vw, 6px)', textAlign: 'center', fontWeight: '500'}}>
                    Total Amount
                  </div>
                  <div className="summary-total-amount" style={{fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: '700', color: '#dc2626', textAlign: 'center'}}>{subtotal} ৳</div>
                </div>
              </div>
              
              <Link to="/checkout" className="proceed-checkout-btn" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'clamp(8px, 2vw, 10px)', background: 'linear-gradient(135deg, #dc2626, #991b1b)', color: 'white', padding: 'clamp(14px, 3vw, 16px)', borderRadius: 'clamp(8px, 2vw, 10px)', textDecoration: 'none', fontWeight: '700', fontSize: 'clamp(1rem, 2.5vw, 1.1rem)', boxShadow: '0 6px 20px rgba(220, 38, 38, 0.4)', transition: 'all 0.3s ease', marginBottom: 'clamp(12px, 3vw, 16px)'}}>
                <span style={{fontSize: 'clamp(1.2rem, 3vw, 1.3rem)'}}>🚀</span> Proceed to Checkout
              </Link>
              
              <Link to="/menu" className="continue-shopping-link" style={{display: 'block', textAlign: 'center', color: '#6b7280', textDecoration: 'none', fontSize: 'clamp(0.875rem, 2vw, 0.95rem)', fontWeight: '500', transition: 'all 0.2s ease'}}>
                <span style={{fontSize: 'clamp(1rem, 2.5vw, 1.1rem)'}}>🍕</span> or Continue Shopping
              </Link>
            </div>
          </div>
        )}
        
       
      </div>
    </div>
  )
}

export default Cart
