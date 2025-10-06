import React, { useState, useEffect, useRef } from "react";
import { useCart } from "./CartContext";
import supplementImg from "../assets/supplement.jpeg";
import yogaMatImg from "../assets/yogamat.jpg";
import detoxTeaImg from "../assets/tea.jpg";
import oilsImg from "../assets/oil.jpg";
import apparelImg from "../assets/apparel.webp";

const Products = () => {
  const { addToCart, notification } = useCart();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollDirection, setScrollDirection] = useState("down");
  const [lastScrollY, setLastScrollY] = useState(0);
  const sectionRef = useRef(null);

  const products = [
    {
      id: 1,
      name: "Herbal Wellness Supplements",
      description: "Natural supplements for immunity and energy.",
      price: 29.99,
      image: supplementImg,
    },
    {
      id: 2,
      name: "Yoga and Pilates Mats",
      description: "High-quality mats for comfortable workouts.",
      price: 49.99,
      image: yogaMatImg,
    },
    {
      id: 3,
      name: "Detox Teas",
      description: "Herbal teas to cleanse and detoxify the body.",
      price: 19.99,
      image: detoxTeaImg,
    },
    {
      id: 4,
      name: "Essential Oils",
      description: "Selection of complementary essential oils.",
      price: 24.99,
      image: oilsImg,
    },
    {
      id: 5,
      name: "Wellness Apparel",
      description: "Comfortable activewear for yoga classes.",
      price: 39.99,
      image: apparelImg,
    },
  ];

  // Detect scroll direction
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY) {
        setScrollDirection("down");
      } else if (currentScrollY < lastScrollY) {
        setScrollDirection("up");
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Intersection Observer with direction-based animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -100px 0px"
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Auto-rotate products based on scroll direction
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => 
        scrollDirection === "down" 
          ? (prev + 1) % products.length 
          : (prev - 1 + products.length) % products.length
      );
    }, 4000);
    return () => clearInterval(interval);
  }, [products.length, scrollDirection]);

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % products.length);
  const prevSlide = () =>
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);

  const getVisibleProducts = () => {
    return [
      products[currentIndex % products.length],
      products[(currentIndex + 1) % products.length],
      products[(currentIndex + 2) % products.length],
      products[(currentIndex + 3) % products.length],
    ];
  };

  // Animation style based on scroll direction
  const getAnimationStyle = (delay) => {
    return {
      transform: isVisible 
        ? "translateY(0)" 
        : scrollDirection === "down" 
          ? "translateY(50px)" 
          : "translateY(-50px)",
      opacity: isVisible ? 1 : 0,
      transition: `all 0.5s ease ${delay}s`,
    };
  };

  return (
    <section
      ref={sectionRef}
      style={{
        padding: "4rem 0",
        backgroundColor: "white",
        textAlign: "center",
        fontFamily: "'Cormorant Garamond', serif",
        position: "relative",
        opacity: isVisible ? 1 : 0,
        transition: "opacity 0.5s ease",
      }}
    >
      {/* Notification */}
      {notification && (
        <div style={{
          position: 'fixed',
          top: '100px',
          right: '20px',
          backgroundColor: '#730225',
          color: 'white',
          padding: '10px 20px',
          borderRadius: '4px',
          zIndex: 1000,
          animation: 'fadeInOut 3s ease-in-out'
        }}>
          {notification}
        </div>
      )}

      {/* Arrows */}
      <button
        onClick={prevSlide}
        style={{
          position: "absolute",
          left: "30px",
          top: "50%",
          transform: "translateY(-50%)",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          fontSize: "40px",
          color: "#730225",
          zIndex: 100,
          outline: "none",
          transition: "transform 0.3s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-50%) scale(1.2)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(-50%)")}
      >
        ❮
      </button>
      <button
        onClick={nextSlide}
        style={{
          position: "absolute",
          right: "30px",
          top: "50%",
          transform: "translateY(-50%)",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          fontSize: "40px",
          color: "#730225",
          zIndex: 100,
          outline: "none",
          transition: "transform 0.3s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-50%) scale(1.2)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(-50%)")}
      >
        ❯
      </button>

      <div style={{ 
        maxWidth: "1200px", 
        margin: "0 auto", 
        padding: "0 20px",
        ...getAnimationStyle(0)
      }}>
        {/* Shop Title */}
        <p
          style={{
            fontSize: "1.5rem",
            color: "#730225",
            letterSpacing: "2px",
            marginBottom: "1rem",
            fontFamily: "'Parisienne', cursive",
            ...getAnimationStyle(0.1),
          }}
        >
          Shop
        </p>

        {/* Main Title */}
        <h2
          style={{
            fontSize: "2.5rem",
            fontWeight: "500",
            marginBottom: "1.5rem",
            color: "#730225",
            fontFamily: "'Dancing Script', cursive",
            marginTop: '-1rem',
            ...getAnimationStyle(0.2),
          }}
        >
          <span
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontWeight: "700",
              color: "#730225",
              marginRight: "8px",
            }}
          >
            FitDiva
          </span>{" "}
          Products
        </h2>

        {/* Description */}
        <p
          style={{
            fontSize: "1.1rem",
            color: "#B76A7A",
            marginBottom: "1rem",
            maxWidth: "700px",
            marginLeft: "auto",
            marginRight: "auto",
            lineHeight: "1.6",
            fontFamily: "'Montserrat', sans-serif",
            marginTop: '-1.5rem',
            ...getAnimationStyle(0.3),
          }}
        >
          Explore our range of wellness products
        </p>

        {/* Products */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            justifyContent: "flex-start",
            padding: "10px 0",
            overflow: "hidden",
            minHeight: "450px",
          }}
        >
          {getVisibleProducts().map((product, index) => (
            <div
              key={`${product.id}-${currentIndex}`}
              style={{
                backgroundColor: "#f9f3f0",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                width: "calc(25% - 15px)",
                minWidth: "250px",
                height: "420px",
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
                transition: "transform 0.3s ease",
                ...getAnimationStyle(0.4 + index * 0.1),
              }}
            >
              {/* Image */}
              <div
                style={{ 
                  height: "200px", 
                  overflow: "hidden", 
                  flexShrink: 0,
                  transition: "transform 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ 
                    width: "100%", 
                    height: "100%", 
                    objectFit: "cover",
                    transition: "transform 0.5s ease",
                  }}
                />
              </div>

              {/* Text */}
              <div
                style={{
                  padding: "15px",
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ textAlign: "center" }}>
                  <h3
                    style={{
                      fontSize: "1rem",
                      marginBottom: "10px",
                      color: "#333",
                      fontWeight: "600",
                      fontFamily: "'Montserrat', sans-serif",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#730225")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#333")}
                  >
                    {product.name}
                  </h3>
                  <p
                    style={{
                      color: "#730225",
                      marginBottom: "12px",
                      fontSize: "0.9rem",
                      lineHeight: "1.5",
                      fontFamily: "'Montserrat', sans-serif",
                    }}
                  >
                    {product.description}
                  </p>
                  <div style={{ margin: "15px 0" }}>
                    <span
                      style={{
                        fontSize: "1.1rem",
                        fontWeight: "600",
                        color: "#730225",
                        marginBottom: "15px",
                        display: "block",
                        fontFamily: "'Montserrat', sans-serif",
                      }}
                    >
                      ${product.price.toFixed(2)}
                    </span>

                    <button
                      onClick={() => addToCart(product)}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      style={{
                        backgroundColor:
                          hoveredIndex === index ? "transparent" : "#730225",
                        color: hoveredIndex === index ? "#730225" : "white",
                        border: "2px solid #730225",
                        padding: "10px 76px",
                        borderRadius: "0",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: "bold",
                        outline: "none",
                      }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "8px",
            marginTop: "20px",
            ...getAnimationStyle(0.8),
          }}
        >
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                border: "none",
                backgroundColor: currentIndex === index ? "#730225" : "#ddd",
                cursor: "pointer",
                transition: "all 0.3s ease",
                padding: 0,
              }}
              onMouseEnter={(e) => {
                if (currentIndex !== index) {
                  e.currentTarget.style.transform = "scale(1.2)";
                  e.currentTarget.style.backgroundColor = "#B76A7A";
                }
              }}
              onMouseLeave={(e) => {
                if (currentIndex !== index) {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.backgroundColor = "#ddd";
                }
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;