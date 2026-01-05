import React, { useState } from 'react';

const Banner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="banner-container" style={{
      width: '100%',
      padding: '15px 0',
      textAlign: 'center',
      borderBottom: '3px solid black',
      borderRadius: '0 0 50px 50px',
      fontSize: '1.2rem',
      fontWeight: 'bold',
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '10px'
      }}>
        Single Serve Bags Now Available!
      </div>
      <div
        onClick={() => setIsVisible(false)}
        style={{
          position: 'absolute',
          right: '20px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '30px',
          height: '30px',
          borderRadius: '50%',
          border: '2px solid black',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          fontWeight: 'normal',
          backgroundColor: '#C8C8C8'
        }}>
        X
      </div>
    </div>
  );
};

export default Banner;
