import React from 'react';

const MarqueeBanner = () => {
  return (
    <div style={{
      width: '100%',
      overflow: 'hidden',  // Prevents horizontal scrollbar
      whiteSpace: 'nowrap',
      boxSizing: 'border-box',
      color: '#000',
      padding: '20px 0',  // Adjusted padding for more height if needed
      fontSize: '50px',  // Increased font size for better visibility
      fontWeight: 'bold',
      fontFamily: 'sans-serif',
      textTransform: 'uppercase',
      lineHeight: '50px',  // Match the line height to the font size for proper alignment
      height: '50px',  // Ensure container height matches line height to avoid clipping
      display: 'flex',  // Added flexbox for vertical centering
      alignItems: 'center',  // Vertically center the text within the container
    }}>
      <div style={{
        display: 'inline-block',
        animation: 'marquee 15s linear infinite',  // Adjust the duration for smoother or faster scrolling
        whiteSpace: 'nowrap',  // Prevent the text from wrapping and ensure it's continuous
      }}>
        YONE THE BEST FITNESS • YONE THE BEST FITNESS • YONE THE BEST FITNESS •
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }  // Start from the right side of the container
          100% { transform: translateX(-100%); }  // Move to the left side of the container
        }
      `}</style>
    </div>
  );
};

export default MarqueeBanner;
