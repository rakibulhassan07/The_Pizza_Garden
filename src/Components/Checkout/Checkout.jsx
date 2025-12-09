import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../Context/CartContext'
import useAxiosPublic from '../../Hooks/useAxiosPublic'
import './Checkout.css'

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart()
  const axiosPublic = useAxiosPublic()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    deliveryArea: '',
    fullAddress: '',
    specialInstructions: '',
    paymentMethod: 'Cash on Delivery'
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  // Delivery areas with fees
  const deliveryAreas = [
    { name: 'মোমেন বাজার', fee: 160, nameEn: 'Momen Bazar' },
    { name: 'ফেরী ঘাট', fee: 150, nameEn: 'Ferry Ghat' },
    { name: 'চানডুমামায়', fee: 120, nameEn: 'Chandumama' },
    { name: 'কদমতলী', fee: 50, nameEn: 'Kadamtoli' },
    { name: 'রায়েরবাজার', fee: 60, nameEn: 'Rayerbazar' },
    { name: 'শ্যামলী', fee: 70, nameEn: 'Shyamoli' },
    { name: 'কল্যাণপুর', fee: 80, nameEn: 'Kalyanpur' },
    { name: 'ধানমন্ডি', fee: 100, nameEn: 'Dhanmondi' }
  ]

  const subtotal = getCartTotal()
  
  // Calculate delivery fee based on selected area
  const getDeliveryFee = () => {
    const selectedArea = deliveryAreas.find(area => area.name === formData.deliveryArea)
    if (!selectedArea) return 0
    
    return selectedArea.fee
  }
  
  const deliveryFee = getDeliveryFee()
  const total = subtotal + deliveryFee

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.fullName || !formData.phoneNumber || !formData.deliveryArea || !formData.fullAddress) {
      alert('Please fill in all required fields.')
      return
    }

    if (cartItems.length === 0) {
      alert('Your cart is empty!')
      return
    }

    setIsSubmitting(true)

    try {
      // Prepare order data
      const orderData = {
        customerInfo: {
          fullName: formData.fullName,
          phoneNumber: formData.phoneNumber,
          deliveryArea: formData.deliveryArea,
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
        deliveryFee: deliveryFee,
        total: total
      }

      // Send order to backend
      const response = await axiosPublic.post('/orders', orderData)

      if (response.data.success) {
        alert(`Order placed successfully! Your order number is: ${response.data.orderNumber}`)
        
        // Clear cart
        clearCart()
        
        // Redirect to home or order confirmation page
        navigate('/')
      }
    } catch (error) {
      console.error('Error placing order:', error)
      alert('Failed to place order. Please try again or call us at 01874327077')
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
        <h1 className="checkout-title">Complete Your Order</h1>
        
        <div className="info-banner">
          <span className="info-icon">ⓘ</span>
          <span className="info-text">
            অনলাইনে অর্ডার করতে সমস্যা হলে কল করুন <strong>01874327077</strong>
          </span>
        </div>

        <div className="checkout-content">
          {/* Left Side - Form */}
          <div className="checkout-form-section">
            <form onSubmit={handleSubmit}>
              {/* 1. Delivery Details */}
              <div className="form-section">
                <h2 className="section-heading">1. Delivery Details</h2>
                
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Full Name <span className="required">*</span>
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
                    <label className="form-label">
                      Phone Number <span className="required">*</span>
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
                  <label className="form-label">
                    Select or Search Delivery Area <span className="required">*</span>
                  </label>
                  <div className="area-info-text">
                    দয়া করে ডেলিভারি এরিয়া সিলেক্ট করুন। মোমেন বাজার, ফেরী ঘাট, চানডুমামায় ডেলিভারি চার্জ ফ্রি ১০০ টাকার বেশী অর্ডারের ক্ষেত্রে।
                  </div>
                  <select
                    name="deliveryArea"
                    value={formData.deliveryArea}
                    onChange={handleInputChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select your area...</option>
                    {deliveryAreas.map((area, index) => (
                      <option key={index} value={area.name}>
                        {area.name} ({area.nameEn}) - {area.fee} BDT
                      </option>
                    ))}
                  </select>
                  
                  {formData.deliveryArea && (
                    <div className="delivery-fee-info">
                      <span className="fee-icon">🚚</span>
                      <span className="fee-text">
                        Delivery Fee: <strong>{deliveryFee} BDT</strong>
                      </span>
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Full Address (House, Road, Block) <span className="required">*</span>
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
                  <label className="form-label">
                    Note / Special Instructions (Optional)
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
              <div className="form-section">
                <h2 className="section-heading">2. Payment Method</h2>
                
                <div className="payment-option">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Cash on Delivery"
                      checked={formData.paymentMethod === 'Cash on Delivery'}
                      onChange={handleInputChange}
                    />
                    <div className="radio-content">
                      <strong>Cash on Delivery</strong>
                      <p>Please pay the rider when you receive your order.</p>
                      
                    </div>
                  </label>
                </div>
              </div>

              
            </form>
          </div>

          {/* Right Side - Order Summary */}
          <div className="checkout-summary-box">
            <h3 className="summary-title">Order Summary</h3>
            
            <div className="summary-items">
              {cartItems.map((item, index) => (
                <div key={index} className="summary-item">
                  <span className="item-quantity">{item.quantity}x</span>
                  <span className="item-name">
                    {item.name}{item.size && ` (${item.size})`}
                  </span>
                  <span className="item-total">{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="summary-details">
              <div className="summary-line">
                <span className="summary-label">Subtotal</span>
                <span className="summary-value">{subtotal} BDT</span>
              </div>
              <div className="summary-line">
                <span className="summary-label">Delivery Fee</span>
                <span className="summary-value">
                  {formData.deliveryArea ? `${deliveryFee} BDT` : '...'}
                </span>
              </div>
              
              <div className="summary-line total-line">
                <span className="summary-label">Total</span>
                <span className="summary-value">
                  {formData.deliveryArea ? `${total} BDT` : '...'}
                </span>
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
              </div>

              <button 
                type="submit" 
                onClick={handleSubmit}
                className="place-order-btn-mobile"
                disabled={!formData.fullName || !formData.phoneNumber || !formData.deliveryArea || !formData.fullAddress || isSubmitting}
              >
                {isSubmitting ? 'Placing Order...' : 'Place Order'}
              </button>

              {(!formData.fullName || !formData.phoneNumber || !formData.deliveryArea || !formData.fullAddress) && (
                <p className="error-text">Please fill in all required fields to place your order.</p>
              )}
            </div>
            <button 
              type="submit" 
              className="place-order-btn"
              onClick={handleSubmit}
              disabled={!formData.fullName || !formData.phoneNumber || !formData.deliveryArea || !formData.fullAddress || isSubmitting}
            >
              {isSubmitting ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
