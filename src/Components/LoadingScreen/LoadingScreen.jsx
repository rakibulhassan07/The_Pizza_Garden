import { useEffect, useState } from 'react';
import './LoadingScreen.css';

const LoadingScreen = ({ onLoadingComplete }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        onLoadingComplete();
      }, 500);
    }, 2000);

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  return (
    <div className={`loading-screen ${fadeOut ? 'fade-out' : ''}`}>
      <div className="loading-container">
        <div className="pizza-circle">
          <div className="pizza-inner">
            <svg className="pizza-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="45" fill="#FFD93D" />
              <circle cx="30" cy="30" r="5" fill="#FF6B6B" />
              <circle cx="70" cy="35" r="5" fill="#FF6B6B" />
              <circle cx="45" cy="55" r="5" fill="#FF6B6B" />
              <circle cx="65" cy="65" r="5" fill="#FF6B6B" />
              <circle cx="35" cy="70" r="5" fill="#FF6B6B" />
              <path d="M 50 5 L 50 95" stroke="#F7931E" strokeWidth="2" opacity="0.3"/>
              <path d="M 50 5 L 85 75" stroke="#F7931E" strokeWidth="2" opacity="0.3"/>
              <path d="M 50 5 L 15 75" stroke="#F7931E" strokeWidth="2" opacity="0.3"/>
            </svg>
          </div>
          <div className="pizza-ring"></div>
        </div>
        
        <div className="brand-container">
          <h1 className="loading-text">The Pizza Garden</h1>
          <p className="loading-subtitle">Crafting Delicious Moments</p>
        </div>
        
        <div className="loading-progress">
          <div className="progress-bar"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
