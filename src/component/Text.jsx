import React from 'react';

const FitDivaMarquee = () => {
  // Marquee container styling
  const marqueeContainerStyle = {
    backgroundColor: "#f5f0ff", // Soft purple background (brand-friendly)
    padding: "14px 0",
    overflow: "hidden",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    margin: "20px 0",
    border: "1px solid #e0d0ff"
  };

  // Scrolling content styling
  const marqueeContentStyle = {
    display: "inline-block",
    whiteSpace: "nowrap",
    animation: "scroll 25s linear infinite",
    paddingLeft: "100%", // Ensures smooth entry
    fontSize: "16px",
    fontWeight: "600",
    color: "#6a3093" // FitDiva brand purple
  };

  // Individual message styling
  const messageStyle = {
    display: "inline-block",
    margin: "0 40px",
    padding: "6px 12px",
    background: "rgba(106, 48, 147, 0.1)",
    borderRadius: "20px",
    fontFamily: "'Poppins', sans-serif"
  };

  // Keyframes for smooth scrolling
  const keyframes = `
    @keyframes scroll {
      0% { transform: translateX(0); }
      100% { transform: translateX(-100%); }
    }
  `;

  // FitDiva promotional messages
  const messages = [
    "🌟 NEW: Naturopathy + Yoga + Pilates Holistic Plans!",
    "💪 Youth Wellness Programs Now Available!",
    "🧘‍♀️ Join Our Yoga & Pilates Classes – Book Today!",
    "🌿 Try FitDiva’s Herbal Supplements & Detox Teas!",
    "🛒 Shop Wellness Mats & Essential Oils Online!",
    "📱 Coming Soon: FitDiva Wellness App!",
    "🏆 MS Wellness Internal 2021 Expert Guidance!"
  ];

  return (
    <div style={marqueeContainerStyle}>
      <style>{keyframes}</style>
      <div style={marqueeContentStyle}>
        {/* Double the messages for seamless looping */}
        {[...messages, ...messages].map((msg, index) => (
          <span key={index} style={messageStyle}>
            {msg}
          </span>
        ))}
      </div>
    </div>
  );
};

export default FitDivaMarquee;