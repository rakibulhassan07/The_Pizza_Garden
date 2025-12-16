import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../../provider/AuthProvider';
import { FaStar, FaRegStar, FaUser } from 'react-icons/fa';
import Swal from 'sweetalert2';
import useAxiosPublic from '../../Hooks/useAxiosPublic';
import './Reviews.css';

const Reviews = () => {
  const { user } = useContext(AuthContext);
  const axiosPublic = useAxiosPublic();
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [userName, setUserName] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchingReviews, setFetchingReviews] = useState(true);

  // Fetch all reviews
  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setFetchingReviews(true);
      const response = await axiosPublic.get('/reviews');
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setFetchingReviews(false);
    }
  };

  // Handle review submission
  const handleSubmitReview = async (e) => {
    e.preventDefault();

    // Validation for non-logged-in users
    if (!user && !userName.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Name Required',
        text: 'Please provide your name',
        confirmButtonColor: '#dc2626'
      });
      return;
    }

    if (rating === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Rating Required',
        text: 'Please select a rating',
        confirmButtonColor: '#dc2626'
      });
      return;
    }

    if (!reviewText.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Review Required',
        text: 'Please write your review',
        confirmButtonColor: '#dc2626'
      });
      return;
    }

    try {
      setLoading(true);
      const reviewData = {
        userName: user ? user.displayName : userName.trim(),
        userEmail: user ? user.email : 'guest@pizzagarden.com',
        userPhoto: user ? user.photoURL : null,
        rating: rating,
        review: reviewText.trim(),
        date: new Date().toISOString()
      };

      await axiosPublic.post('/reviews', reviewData);

      Swal.fire({
        icon: 'success',
        title: 'Review Submitted!',
        text: 'Thank you for your feedback',
        confirmButtonColor: '#dc2626'
      });

      // Reset form
      setRating(0);
      setReviewText('');
      if (!user) {
        setUserName('');
      }
      // Refresh reviews
      fetchReviews();
    } catch (error) {
      console.error('Error submitting review:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to submit review. Please try again.',
        confirmButtonColor: '#dc2626'
      });
    } finally {
      setLoading(false);
    }
  };

  // Render star rating
  const renderStars = (count, interactive = false) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (interactive) {
        stars.push(
          <span
            key={i}
            className="star-icon interactive"
            onClick={() => setRating(i)}
            onMouseEnter={() => setHoverRating(i)}
            onMouseLeave={() => setHoverRating(0)}
          >
            {(hoverRating || rating) >= i ? <FaStar /> : <FaRegStar />}
          </span>
        );
      } else {
        stars.push(
          <span key={i} className="star-icon">
            {i <= count ? <FaStar /> : <FaRegStar />}
          </span>
        );
      }
    }
    return stars;
  };

  // Calculate average rating
  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <div className="reviews-page">
      {/* Hero Section */}
      <section className="reviews-hero" style={{
        background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
        padding: 'clamp(3rem, 6vw, 5rem) clamp(1rem, 3vw, 2rem)',
        textAlign: 'center',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.1), transparent)',
          borderRadius: '50%'
        }}></div>
        
        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3rem)',
          fontWeight: '800',
          marginBottom: 'clamp(0.75rem, 2vw, 1rem)'
        }}>
          Customer Reviews
        </h1>
        <p style={{
          fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
          opacity: 0.95,
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          Share your experience and help others discover great food!
        </p>

        {/* Average Rating Display */}
        {reviews.length > 0 && (
          <div style={{
            marginTop: 'clamp(1.5rem, 3vw, 2rem)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            fontSize: 'clamp(1.2rem, 3vw, 1.5rem)'
          }}>
            <span style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: '800' }}>
              {averageRating}
            </span>
            <div style={{ display: 'flex', gap: '0.25rem', color: '#fbbf24' }}>
              {renderStars(Math.round(averageRating))}
            </div>
            <span style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)', opacity: 0.9 }}>
              ({reviews.length} reviews)
            </span>
          </div>
        )}
      </section>

      <div className="reviews-container">
        {/* Review Submission Form */}
        <section className="review-form-section">
          <div className="review-form-card">
            <h2 style={{
              fontSize: 'clamp(1.5rem, 3.5vw, 2rem)',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #dc2626, #991b1b)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
              textAlign: 'center'
            }}>
              Write a Review
            </h2>
            <p style={{
              textAlign: 'center',
              color: '#6b7280',
              marginBottom: 'clamp(1.5rem, 3vw, 2rem)',
              fontSize: 'clamp(0.9rem, 2vw, 1rem)'
            }}>
              Tell us about your dining experience
            </p>

            <form onSubmit={handleSubmitReview}>
              {/* Name field for non-logged-in users */}
              {!user && (
                <div className="form-group">
                  <label style={{
                    fontSize: 'clamp(0.95rem, 2.2vw, 1.05rem)',
                    fontWeight: '600',
                    color: '#1f2937',
                    marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                    display: 'block'
                  }}>
                    Your Name <span style={{ color: '#dc2626' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Enter your name"
                    style={{
                      width: '100%',
                      padding: 'clamp(0.75rem, 2vw, 1rem)',
                      fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                      border: '2px solid #e5e7eb',
                      borderRadius: 'clamp(8px, 1.5vw, 12px)',
                      fontFamily: 'inherit',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#dc2626'}
                    onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                  />
                </div>
              )}

              {/* Rating Stars */}
              <div className="form-group">
                <label style={{
                  fontSize: 'clamp(0.95rem, 2.2vw, 1.05rem)',
                  fontWeight: '600',
                  color: '#1f2937',
                  marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                  display: 'block'
                }}>
                  Your Rating <span style={{ color: '#dc2626' }}>*</span>
                </label>
                <div className="star-rating" style={{
                  display: 'flex',
                  gap: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                  fontSize: 'clamp(2rem, 5vw, 2.5rem)',
                  color: '#fbbf24',
                  marginBottom: 'clamp(1rem, 2vw, 1.5rem)'
                }}>
                  {renderStars(rating, true)}
                </div>
              </div>

              {/* Review Text */}
              <div className="form-group">
                <label style={{
                  fontSize: 'clamp(0.95rem, 2.2vw, 1.05rem)',
                  fontWeight: '600',
                  color: '#1f2937',
                  marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                  display: 'block'
                }}>
                  Your Review <span style={{ color: '#dc2626' }}>*</span>
                </label>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your thoughts about our food and service..."
                  rows="5"
                  style={{
                    width: '100%',
                    padding: 'clamp(0.75rem, 2vw, 1rem)',
                    fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                    border: '2px solid #e5e7eb',
                    borderRadius: 'clamp(8px, 1.5vw, 12px)',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                    transition: 'border-color 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#dc2626'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: 'clamp(0.9rem, 2.5vw, 1.1rem)',
                  background: loading 
                    ? 'linear-gradient(135deg, #9ca3af, #6b7280)' 
                    : 'linear-gradient(135deg, #dc2626, #991b1b)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 'clamp(8px, 1.5vw, 12px)',
                  fontSize: 'clamp(1rem, 2.5vw, 1.1rem)',
                  fontWeight: '700',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  boxShadow: '0 4px 15px rgba(220, 38, 38, 0.3)'
                }}
                onMouseOver={(e) => {
                  if (!loading) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(220, 38, 38, 0.4)';
                  }
                }}
                onMouseOut={(e) => {
                  if (!loading) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(220, 38, 38, 0.3)';
                  }
                }}
              >
                {loading ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        </section>

        {/* Reviews Display Section */}
        <section className="reviews-display-section">
          <h2 style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #dc2626, #991b1b)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: 'clamp(1.5rem, 3vw, 2rem)',
            textAlign: 'center'
          }}>
            What Our Customers Say
          </h2>

          {fetchingReviews ? (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
              <div className="spinner" style={{
                width: '50px',
                height: '50px',
                border: '4px solid #fee2e2',
                borderTop: '4px solid #dc2626',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto'
              }}></div>
            </div>
          ) : reviews.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: 'clamp(3rem, 6vw, 5rem)',
              color: '#6b7280',
              fontSize: 'clamp(1rem, 2.5vw, 1.2rem)'
            }}>
              <p>No reviews yet. Be the first to share your experience!</p>
            </div>
          ) : (
            <div className="reviews-grid">
              {reviews.map((review, index) => (
                <div key={index} className="review-card" style={{
                  background: 'white',
                  borderRadius: 'clamp(12px, 2vw, 16px)',
                  padding: 'clamp(1.25rem, 3vw, 1.75rem)',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
                  transition: 'all 0.3s ease',
                  border: '2px solid #fee2e2'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(220, 38, 38, 0.15)';
                  e.currentTarget.style.borderColor = '#dc2626';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.08)';
                  e.currentTarget.style.borderColor = '#fee2e2';
                }}>
                  {/* User Info */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'clamp(0.75rem, 2vw, 1rem)',
                    marginBottom: 'clamp(0.75rem, 2vw, 1rem)'
                  }}>
                    {review.userPhoto ? (
                      <img
                        src={review.userPhoto}
                        alt={review.userName}
                        style={{
                          width: 'clamp(45px, 10vw, 55px)',
                          height: 'clamp(45px, 10vw, 55px)',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          border: '2px solid #fee2e2'
                        }}
                      />
                    ) : (
                      <div style={{
                        width: 'clamp(45px, 10vw, 55px)',
                        height: 'clamp(45px, 10vw, 55px)',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: 'clamp(1.2rem, 3vw, 1.5rem)'
                      }}>
                        <FaUser />
                      </div>
                    )}
                    <div>
                      <h3 style={{
                        fontSize: 'clamp(1rem, 2.5vw, 1.15rem)',
                        fontWeight: '700',
                        color: '#1f2937',
                        marginBottom: 'clamp(0.15rem, 0.5vw, 0.25rem)'
                      }}>
                        {review.userName}
                      </h3>
                      <div style={{
                        display: 'flex',
                        gap: '0.25rem',
                        color: '#fbbf24',
                        fontSize: 'clamp(0.9rem, 2vw, 1rem)'
                      }}>
                        {renderStars(review.rating)}
                      </div>
                    </div>
                  </div>

                  {/* Review Text */}
                  <p style={{
                    fontSize: 'clamp(0.9rem, 2.2vw, 1rem)',
                    color: '#4b5563',
                    lineHeight: 1.7,
                    marginBottom: 'clamp(0.75rem, 2vw, 1rem)'
                  }}>
                    {review.review}
                  </p>

                  {/* Date */}
                  <p style={{
                    fontSize: 'clamp(0.8rem, 1.8vw, 0.875rem)',
                    color: '#9ca3af',
                    fontStyle: 'italic'
                  }}>
                    {new Date(review.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Reviews;
