import React, { useState, useEffect, useRef } from 'react';
import img1 from '../assets/hero1.jpg';
import img2 from '../assets/hero2.jpg';
import img3 from '../assets/hero3.jpg';

const ProductSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHoveringShop, setIsHoveringShop] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const sliderRef = useRef(null);
  const autoSlideInterval = useRef(null);

  const slides = [
    {
      title: ["Soft Pinch Matte Bouncy", "Blush"],
      description: "A pillowy, matte blush that blends like a cream, blurs like a powder, and wears like a dream.",
      gif: img1,
      bgColor: '#730225'
    },
    {
      title: ["Natural Radiance Glow", "Balm"],
      description: "Experience the perfect balance of color and texture for a natural, flushed look.",
      gif: img2,
      bgColor: '#8A0B2E'
    },
    {
      title: ["Velvet Touch Long-Wear", "Tint"],
      description: "Long-lasting formula that stays fresh all day without fading.",
      gif: img3,
      bgColor: '#5C021D'
    }
  ];

  const totalSlides = slides.length;

  useEffect(() => {
    // Check if mobile on mount and on resize
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);

    // Prevent scrollbar flash
    document.documentElement.style.overflowX = 'hidden';
    document.body.style.overflowX = 'hidden';

    startAutoSlide();

    return () => {
      clearInterval(autoSlideInterval.current);
      window.removeEventListener('resize', checkIfMobile);
      // Restore default overflow
      document.documentElement.style.overflowX = '';
      document.body.style.overflowX = '';
    };
  }, []);

  const startAutoSlide = () => {
    clearInterval(autoSlideInterval.current);
    autoSlideInterval.current = setInterval(() => {
      nextSlide();
    }, 5000);
  };

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Parisienne&display=swap" rel="stylesheet" />
      
      <div 
        style={{
          width: '100vw',
          minHeight: isMobile ? '100vh' : '94vh',
          position: 'relative',
          overflow: 'hidden',
          marginTop: isMobile ? '0' : '60px',
          zIndex: 2,
        }} 
        ref={sliderRef}
      >
        {/* Sliding images container - changes for mobile */}
        <div style={{
          position: 'absolute',
          width: isMobile ? '100vw' : '50vw',
          height: '100%',
          zIndex: 1,
          overflow: 'hidden',
          display: 'flex'
        }}>
          {slides.map((slide, index) => (
            <div 
              key={index}
              style={{
                width: '100%',
                height: '100%',
                flexShrink: 0,
                position: 'relative',
                transform: `translateX(-${currentSlide * 100}%)`,
                transition: 'transform 0.8s ease-in-out'
              }}
            >
              <img 
                src={slide.gif}
                alt={slide.title.join(' ')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  position: 'absolute',
                  top: 0,
                  left: 0
                }}
              />
            </div>
          ))}
        </div>

        {/* Fixed container for text content - changes for mobile */}
        <div style={{
          position: 'absolute',
          width: isMobile ? '100vw' : '50vw',
          height: isMobile ? 'auto' : '100%',
          right: 0,
          bottom: isMobile ? '0' : 'auto',
          zIndex: 3,
          backgroundColor: isMobile ? 'rgba(0,0,0,0.5)' : 'transparent',
          padding: isMobile ? '20px' : '0'
        }}>
          {slides.map((slide, index) => (
            <div key={index} style={{
              width: '100%',
              height: isMobile ? 'auto' : '100vh',
              display: 'flex',
              alignItems: isMobile ? 'flex-start' : 'center',
              justifyContent: 'center',
              backgroundColor: isMobile ? 'transparent' : slide.bgColor,
              padding: isMobile ? '20px' : '0 5% 0 10%',
              boxSizing: 'border-box',
              position: 'absolute',
              top: 0,
              left: 0,
              opacity: currentSlide === index ? 1 : 0,
              transition: 'opacity 0.8s ease-in-out',
              pointerEvents: currentSlide === index ? 'auto' : 'none'
            }}>
              <div style={{
                maxWidth: isMobile ? '100%' : '500px',
                width: '100%',
                marginLeft: isMobile ? '0' : '20px',
                transform: currentSlide === index ? 'translateY(0)' : 'translateY(20px)',
                opacity: currentSlide === index ? 1 : 0,
                transition: 'transform 0.8s ease-in-out, opacity 0.8s ease-in-out',
                transitionDelay: '0.2s'
              }}>
                <div style={{
                  fontSize: isMobile ? '16px' : '20px',
                  letterSpacing: '3px',
                  color: 'white',
                  marginBottom: '10px',
                  fontFamily: "'Parisienne', cursive",
                  fontWeight: 'bold',
                  whiteSpace: isMobile ? 'normal' : 'nowrap',
                }}>New Arrival</div>

                <h1 style={{
                  fontSize: isMobile ? '28px' : '46px',
                  fontWeight: 'bold',
                  marginBottom: '10px',
                  color: 'white',
                  lineHeight: '1.1',
                  fontFamily: "'Dancing Script', cursive",
                  textShadow: '1px 1px 2px rgba(0,0,0,0.1)',
                  whiteSpace: isMobile ? 'normal' : 'nowrap'
                }}>
                  {slide.title[0]}
                </h1>
                <h1 style={{
                  fontSize: isMobile ? '28px' : '46px',
                  fontWeight: 'bold',
                  marginBottom: '20px',
                  color: 'white',
                  lineHeight: '1.1',
                  fontFamily: "'Dancing Script', cursive",
                  textShadow: '1px 1px 2px rgba(0,0,0,0.1)',
                  whiteSpace: isMobile ? 'normal' : 'nowrap'
                }}>
                  {slide.title[1]}
                </h1>

                <p style={{
                  fontSize: isMobile ? '16px' : '20px',
                  color: 'white',
                  marginBottom: isMobile ? '15px' : '30px',
                  lineHeight: '1.5',
                  maxWidth: '100%',
                  fontFamily: 'Cormorant Garamond',
                }}>{slide.description}</p>

                <button
                  onMouseEnter={() => setIsHoveringShop(true)}
                  onMouseLeave={() => setIsHoveringShop(false)}
                  style={{
                    padding: isMobile ? '10px 20px' : '12px 30px',
                    backgroundColor: isHoveringShop ? 'white' : 'transparent',
                    color: isHoveringShop ? slide.bgColor : 'white',
                    fontWeight: 'bold',
                    borderRadius: '0',
                    transition: 'all 0.3s ease',
                    fontSize: isMobile ? '14px' : '16px',
                    border: '2px solid white',
                    cursor: 'pointer',
                    letterSpacing: '1px',
                    fontFamily: 'Cormorant Garamond', 
                    marginBottom: isMobile ? '20px' : '0'
                  }}
                >
                  SHOP NOW
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation arrows - changes for mobile */}
        <button1 onClick={prevSlide} style={{
          position: 'absolute',
          top: '50%',
          left: isMobile ? '10px' : '20px',
          transform: 'translateY(-50%)',
          background: isMobile ? 'rgba(0,0,0,0.5)' : 'transparent',
          border: 'none',
          outline: 'none',
          cursor: 'pointer',
          zIndex: '10',
          fontSize: isMobile ? '30px' : '40px',
          color: 'white',
          padding: isMobile ? '5px' : '0',
          margin: 0,
          borderRadius: isMobile ? '50%' : '0',
          width: isMobile ? '40px' : 'auto',
          height: isMobile ? '40px' : 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginLeft:'-10px'
        }}>
          ❮
        </button1>

        <button1 onClick={nextSlide} style={{
          position: 'absolute',
          top: '50%',
          right: isMobile ? '10px' : '20px',
          transform: 'translateY(-50%)',
          background: isMobile ? 'rgba(0,0,0,0.5)' : 'transparent',
          border: 'none',
          outline: 'none',
          cursor: 'pointer',
          zIndex: '10',
          fontSize: isMobile ? '30px' : '40px',
          color: 'white',
          padding: isMobile ? '5px' : '0',
          margin: 0,
          borderRadius: isMobile ? '50%' : '0',
          width: isMobile ? '40px' : 'auto',
          height: isMobile ? '40px' : 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          ❯
        </button1>
      </div>
    </>
  );
};

export default ProductSlider;