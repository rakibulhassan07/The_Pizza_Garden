import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../Context/CartContext'
import useAxiosPublic from '../../Hooks/useAxiosPublic'
import Swal from 'sweetalert2'
import './Checkout.css'

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart()
  const axiosPublic = useAxiosPublic()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    fullAddress: '',
    specialInstructions: '',
    paymentMethod: 'Cash on Delivery'
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const subtotal = getCartTotal()
  const total = subtotal

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.fullName || !formData.phoneNumber || !formData.fullAddress) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Information',
        text: 'Please fill in all required fields.',
        confirmButtonColor: '#dc2626'
      })
      return
    }

    if (cartItems.length === 0) {
      Swal.fire({
        icon: 'error',
        title: 'Empty Cart',
        text: 'Your cart is empty!',
        confirmButtonColor: '#dc2626'
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Prepare order data
      const orderData = {
        customerInfo: {
          fullName: formData.fullName,
          phoneNumber: formData.phoneNumber,
          fullAddress: formData.fullAddress,
          specialInstructions: formData.specialInstructions
        },
        items: cartItems.map(item => ({
          name: item.name,
          size: item.size,
          price: item.price,
          quantity: item.quantity,
          total: item.price * item.quantity,
          image: item.image,
          category: item.category
        })),
        paymentMethod: formData.paymentMethod,
        subtotal: subtotal,
        total: total
      }

      // Send order to backend
      const response = await axiosPublic.post('/orders', orderData)

      if (response.data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Order Received! 🎉',
          html: `
            <p style="font-size: 1.1rem; margin-bottom: 10px;">Thank you for your order!</p>
            <p style="font-size: 1rem; color: #6b7280;">Order Number: <strong style="color: #dc2626;">${response.data.orderNumber}</strong></p>
            <p style="font-size: 0.95rem; color: #6b7280; margin-top: 10px;">We'll call you shortly to confirm your order.</p>
          `,
          confirmButtonColor: '#dc2626',
          confirmButtonText: 'Great!'
        }).then(() => {
          // Clear cart
          clearCart()
          
          // Redirect to home
          navigate('/')
        })
      }
    } catch (error) {
      console.error('Error placing order:', error)
      Swal.fire({
        icon: 'error',
        title: 'Order Failed',
        text: 'Failed to place order. Please try again or call us at 01874327077',
        confirmButtonColor: '#dc2626'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <div className="empty-checkout">
          <h2>Your cart is empty</h2>
          <p>Add items to your cart before proceeding to checkout.</p>
          <Link to="/menu" className="back-to-menu-btn">Browse Menu</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <div style={{textAlign: 'center', marginBottom: 'clamp(20px, 4vw, 30px)'}}>
          <div style={{display: 'inline-block', padding: 'clamp(8px, 2vw, 12px) clamp(16px, 3vw, 24px)', background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)', borderRadius: '50px', marginBottom: 'clamp(10px, 2vw, 15px)', boxShadow: '0 4px 15px rgba(220, 38, 38, 0.3)'}}>
            <span style={{fontSize: 'clamp(1.5rem, 4vw, 2rem)'}}>🛒</span>
          </div>
          <h1 className="checkout-title" style={{fontSize: 'clamp(1.5rem, 5vw, 2.2rem)', fontWeight: '700', background: 'linear-gradient(135deg, #dc2626, #991b1b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 'clamp(6px, 1.5vw, 8px)'}}>Complete Your Order</h1>
          <p style={{color: '#6b7280', fontSize: 'clamp(0.875rem, 2vw, 1rem)', fontWeight: '500'}}>Just a few steps away from your delicious meal! 🍕</p>
        </div>
        
        <div className="info-banner" style={{background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)', border: 'clamp(1px, 0.3vw, 2px) solid #fbbf24', boxShadow: '0 4px 12px rgba(251, 191, 36, 0.2)', borderRadius: 'clamp(8px, 2vw, 12px)'}}>
          <span className="info-icon" style={{fontSize: 'clamp(1.2rem, 3vw, 1.5rem)'}}>📞</span>
          <span className="info-text" style={{fontWeight: '500', fontSize: 'clamp(0.8rem, 2vw, 1rem)'}}>
            Having trouble placing your order online? Call us directly at <strong style={{color: '#dc2626'}}>01623-197954</strong>
          </span>
        </div>

        <div className="checkout-content">
          {/* Left Side - Form */}
          <div className="checkout-form-section">
            <form onSubmit={handleSubmit}>
              {/* 1. Delivery Details */}
              <div className="form-section" style={{border: 'clamp(1px, 0.3vw, 2px) solid #fee2e2', borderRadius: 'clamp(8px, 2vw, 12px)', boxShadow: '0 4px 12px rgba(220, 38, 38, 0.08)'}}>
                <h2 className="section-heading" style={{display: 'flex', alignItems: 'center', gap: 'clamp(6px, 1.5vw, 10px)', color: '#dc2626'}}>
                  <span style={{fontSize: 'clamp(1.2rem, 3vw, 1.5rem)'}}>📍</span> 1. Delivery Details
                </h2>
                
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" style={{display: 'flex', alignItems: 'center', gap: 'clamp(4px, 1vw, 6px)', fontSize: 'clamp(0.875rem, 2vw, 0.9375rem)'}}>
                      <span style={{fontSize: 'clamp(1rem, 2.5vw, 1.2rem)'}}>👤</span> Full Name <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" style={{display: 'flex', alignItems: 'center', gap: 'clamp(4px, 1vw, 6px)', fontSize: 'clamp(0.875rem, 2vw, 0.9375rem)'}}>
                      <span style={{fontSize: 'clamp(1rem, 2.5vw, 1.2rem)'}}>📱</span> Phone Number <span className="required">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      placeholder="01XXXXXXXXX"
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" style={{display: 'flex', alignItems: 'center', gap: 'clamp(4px, 1vw, 6px)', fontSize: 'clamp(0.875rem, 2vw, 0.9375rem)'}}>
                    <span style={{fontSize: 'clamp(1rem, 2.5vw, 1.2rem)'}}>🏠</span> Full Address (House, Road, Block) <span className="required">*</span>
                  </label>
                  <textarea
                    name="fullAddress"
                    value={formData.fullAddress}
                    onChange={handleInputChange}
                    className="form-textarea"
                    rows="4"
                    required
                  ></textarea>
                </div>

                <div className="form-group">
                  <label className="form-label" style={{display: 'flex', alignItems: 'center', gap: 'clamp(4px, 1vw, 6px)', fontSize: 'clamp(0.875rem, 2vw, 0.9375rem)'}}>
                    <span style={{fontSize: 'clamp(1rem, 2.5vw, 1.2rem)'}}>📝</span> Note / Special Instructions (Optional)
                  </label>
                  <textarea
                    name="specialInstructions"
                    value={formData.specialInstructions}
                    onChange={handleInputChange}
                    placeholder="e.g. less spicy, don't ring doorbell, etc."
                    className="form-textarea"
                    rows="3"
                  ></textarea>
                </div>
              </div>

              {/* 2. Payment Method */}
              <div className="form-section" style={{border: 'clamp(1px, 0.3vw, 2px) solid #fee2e2', borderRadius: 'clamp(8px, 2vw, 12px)', boxShadow: '0 4px 12px rgba(220, 38, 38, 0.08)'}}>
                <h2 className="section-heading" style={{display: 'flex', alignItems: 'center', gap: 'clamp(6px, 1.5vw, 10px)', color: '#dc2626'}}>
                  <span style={{fontSize: 'clamp(1.2rem, 3vw, 1.5rem)'}}>💳</span> 2. Payment Method
                </h2>
                
                <div className="payment-option" style={{border: 'clamp(1px, 0.3vw, 2px) solid #dc2626', borderRadius: 'clamp(8px, 2vw, 10px)', background: '#fef2f2', padding: 'clamp(12px, 3vw, 16px)'}}>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Cash on Delivery"
                      checked={formData.paymentMethod === 'Cash on Delivery'}
                      onChange={handleInputChange}
                    />
                    <div className="radio-content">
                      <strong style={{display: 'flex', alignItems: 'center', gap: 'clamp(6px, 1.5vw, 8px)', fontSize: 'clamp(1rem, 2.5vw, 1.1rem)'}}>
                        <span style={{fontSize: 'clamp(1.2rem, 3vw, 1.4rem)'}}>💵</span> Cash on Delivery
                      </strong>
                      <p style={{marginTop: 'clamp(4px, 1vw, 6px)', color: '#6b7280', fontSize: 'clamp(0.875rem, 2vw, 1rem)'}}>Please pay the rider when you receive your order.</p>
                      
                    </div>
                  </label>
                </div>
              </div>

              
            </form>
          </div>

          {/* Right Side - Order Summary */}
          <div className="checkout-summary-box" style={{border: 'clamp(1px, 0.3vw, 2px) solid #fee2e2', borderRadius: 'clamp(12px, 3vw, 16px)', boxShadow: '0 8px 24px rgba(220, 38, 38, 0.15)'}}>
            <h3 className="summary-title" style={{background: 'linear-gradient(135deg, #dc2626, #991b1b)', color: 'white', margin: '-1px -1px clamp(15px, 3vw, 20px) -1px', padding: 'clamp(15px, 3vw, 20px)', borderRadius: 'clamp(11px, 2.5vw, 14px) clamp(11px, 2.5vw, 14px) 0 0', display: 'flex', alignItems: 'center', gap: 'clamp(8px, 2vw, 10px)', fontSize: 'clamp(1.1rem, 3vw, 1.3rem)'}}>
              <span style={{fontSize: 'clamp(1.3rem, 3.5vw, 1.5rem)'}}>🧾</span> Order Summary
            </h3>
            
            <div className="summary-items" style={{maxHeight: 'clamp(200px, 40vw, 300px)', overflowY: 'auto', paddingRight: 'clamp(5px, 1.5vw, 10px)'}}>
              {cartItems.map((item, index) => (
                <div key={index} className="summary-item" style={{padding: 'clamp(10px, 2vw, 12px)', background: index % 2 === 0 ? '#fef2f2' : 'white', borderRadius: 'clamp(6px, 1.5vw, 8px)', marginBottom: 'clamp(6px, 1.5vw, 8px)', border: '1px solid #fee2e2'}}>
                  <span className="item-quantity" style={{background: '#dc2626', color: 'white', padding: 'clamp(3px, 1vw, 4px) clamp(8px, 2vw, 10px)', borderRadius: 'clamp(4px, 1vw, 6px)', fontWeight: '600', fontSize: 'clamp(0.875rem, 2vw, 1rem)'}}>{item.quantity}x</span>
                  <span className="item-name" style={{fontWeight: '500', color: '#374151', fontSize: 'clamp(0.875rem, 2vw, 1rem)'}}>
                    {item.name}{item.size && ` (${item.size})`}
                  </span>
                  <span className="item-total" style={{fontWeight: '700', color: '#dc2626', fontSize: 'clamp(0.875rem, 2vw, 1rem)'}}>{item.price * item.quantity} ৳</span>
                </div>
              ))}
            </div>

            <div className="summary-details">
              <div className="summary-line">
                <span className="summary-label">Subtotal</span>
                <span className="summary-value">{subtotal} BDT</span>
              </div>
              
              <div className="summary-line" style={{borderTop: '1px dashed #e5e7eb', paddingTop: '10px', marginTop: '10px'}}>
                <span className="summary-label" style={{fontSize: '0.9rem', color: '#6b7280'}}>Delivery Fee</span>
                <span className="summary-note" style={{fontSize: '0.85rem', color: '#9ca3af', fontStyle: 'italic'}}>Will be confirmed by call</span>
              </div>
              
              <div className="summary-line total-line">
                <span className="summary-label">Total</span>
                <span className="summary-value">{total} BDT</span>
              </div>

              <div className="coupon-section">
                <label className="coupon-label">Have a coupon?</label>
                <div className="coupon-input-group">
                  <input 
                    type="text" 
                    placeholder="Enter coupon code" 
                    className="coupon-input"
                  />
                  <button type="button" className="coupon-apply-btn">Apply</button>
                </div>
              </div>

              <div className="delivery-info">
                <div className="info-item">
                  🕐 <strong>Cooking Time:</strong> 15-20 minutes
                </div>
                <div className="info-item">
                  🚚 <strong>Delivery Time:</strong> 15-20 minutes
                </div>
                <div className="info-item" style={{marginTop: '12px', padding: '10px', backgroundColor: '#fef3c7', borderRadius: '6px', fontSize: '0.85rem'}}>
                  ℹ️ <strong>Note:</strong> Delivery charges will be calculated based on your location and confirmed when we call to verify your order.
                </div>
              </div>

              <button 
                type="submit" 
                onClick={handleSubmit}
                className="place-order-btn-mobile"
                disabled={!formData.fullName || !formData.phoneNumber || !formData.fullAddress || isSubmitting}
                style={{
                  background: isSubmitting ? '#9ca3af' : 'linear-gradient(135deg, #dc2626, #991b1b)', 
                  fontWeight: '700', 
                  fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)', 
                  padding: 'clamp(12px, 3vw, 16px)', 
                  borderRadius: 'clamp(8px, 2vw, 12px)', 
                  boxShadow: '0 6px 20px rgba(220, 38, 38, 0.4)', 
                  transition: 'all 0.3s ease',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 'clamp(6px, 2vw, 10px)',
                  width: '100%',
                  border: 'none'
                }}
              >
                {isSubmitting ? (
                  <>
                    <div style={{
                      border: '3px solid rgba(255,255,255,0.3)', 
                      borderTop: '3px solid white', 
                      borderRadius: '50%', 
                      width: 'clamp(18px, 4vw, 20px)', 
                      height: 'clamp(18px, 4vw, 20px)', 
                      animation: 'spin 1s linear infinite'
                    }}></div> 
                    Placing Order...
                  </>
                ) : (
                  <>
                    <span style={{fontSize: 'clamp(1.2rem, 3vw, 1.3rem)'}}>🚀</span> Place Order
                  </>
                )}
              </button>

              {(!formData.fullName || !formData.phoneNumber || !formData.fullAddress) && (
                <p className="error-text">Please fill in all required fields to place your order.</p>
              )}
            </div>
            <button 
              type="submit" 
              className="place-order-btn"
              onClick={handleSubmit}
              disabled={!formData.fullName || !formData.phoneNumber || !formData.fullAddress || isSubmitting}
              style={{
                background: isSubmitting ? '#9ca3af' : 'linear-gradient(135deg, #dc2626, #991b1b)', 
                fontWeight: '700', 
                fontSize: 'clamp(1rem, 2.5vw, 1.1rem)', 
                padding: 'clamp(14px, 3vw, 16px)', 
                borderRadius: 'clamp(8px, 2vw, 12px)', 
                boxShadow: '0 6px 20px rgba(220, 38, 38, 0.4)', 
                transition: 'all 0.3s ease',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                transform: 'scale(1)',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'clamp(6px, 2vw, 10px)',
                width: '100%',
                border: 'none'
              }}
              onMouseOver={(e) => !isSubmitting && (e.currentTarget.style.transform = 'scale(1.02)')}
              onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              {isSubmitting ? (
                <>
                  <div style={{
                    border: '3px solid rgba(255,255,255,0.3)', 
                    borderTop: '3px solid white', 
                    borderRadius: '50%', 
                    width: 'clamp(18px, 4vw, 20px)', 
                    height: 'clamp(18px, 4vw, 20px)', 
                    animation: 'spin 1s linear infinite'
                  }}></div> 
                  Placing Order...
                </>
              ) : (
                <>
                  <span style={{fontSize: 'clamp(1.2rem, 3vw, 1.3rem)'}}>🚀</span> Place Order
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
