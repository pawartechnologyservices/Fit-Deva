import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Services = () => {
  const [isMobile, setIsMobile] = useState(false);

  const services = [
    {
      title: "Naturopathy Consultation",
      description: "Personalized wellness plans using natural remedies and lifestyle coaching for internal health.",
      img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=500"
    },
    {
      title: "Yoga and Pilates Classes",
      description: "Tailored fitness sessions focusing on flexibility, strength, relaxation, and overall well-being.",
      img: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=500"
    },
    {
      title: "Youth Wellness Programs",
      description: "Yoga, pilates, and mindfulness for youth, addressing body image, stress management, and healthy living.",
      img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500"
    },
    {
      title: "Internal Health Coaching",
      description: "Specialized coaching for internal health with a focus on emotional well-being.",
      img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=500"
    }
  ];

  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "30px",
      fontFamily: "Arial, sans-serif",
      lineHeight: 1.6,
      padding: "20px",
      width: "97%",
      backgroundColor: "#f9f3f0",
    },
    pageTitle: {
      textAlign: "center",
      marginBottom: "-10px",
      color: "#730225",
      fontSize: "2.5rem",
      fontWeight: "bold",
      fontFamily: "'Dancing Script', cursive", 
      marginTop: "1rem",
    },
    gridContainer: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
      gap: "25px",
      width: "100%",
      maxWidth: "1250px",
      padding: "10px",
    },
    serviceCard: {
      position: "relative",
      overflow: "hidden",
      backgroundColor: "#fff",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      height: "350px",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      borderRadius: "0", // Add rounded corners for a modern look
    },
    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
      transition: "transform 0.5s ease",
    },
    overlay: {
      position: "absolute",
      top: "0",
      left: "0",
      right: "0",
      bottom: "0",
      background: "linear-gradient(45deg, rgba(115, 2, 37, 0.8))",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      fontSize: "1.2rem",
      textAlign: "center",
      transition: "opacity 0.8s ease, transform 0.8s ease",
      padding: "20px",
      transform: "scaleX(0) scaleY(0)",
    },
    serviceTitle: {
      fontFamily: "'Dancing Script', cursive", 
      fontSize: "3rem",
      marginBottom: "15px",
      fontWeight: "bold",
    },
    serviceDescription: {
      fontFamily: "Arial, sans-serif",
    }
  };

  const handleMouseEnter = (index) => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  return (
    <div style={styles.container}>
      <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap" rel="stylesheet" />
      
      <motion.p
        style={{
          fontSize: '1.8rem',
          color: '#730225',
          letterSpacing: '2px',
          marginBottom: '-1.5rem',
          fontFamily: "'Parisienne', cursive",
          marginTop: '1.5rem',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Our Services
      </motion.p>

      <motion.h1
        style={styles.pageTitle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        What We Do
      </motion.h1>

      <motion.p
        style={{
          fontSize: '1.1rem',
          color: '#B76A7A',
          marginTop: '-1rem',
          marginBottom: '-1rem',
          maxWidth: '700px',
          marginLeft: 'auto',
          marginRight: 'auto',
          lineHeight: '1.6',
          fontFamily: "'Montserrat', sans-serif"
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        The indispensable support of a health coach
      </motion.p>

      <motion.div
        style={styles.gridContainer}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            style={{
              ...styles.serviceCard,
              transform: hoveredIndex === index ? "scale(1.05)" : "scale(1)",
              boxShadow: hoveredIndex === index ? "0 4px 15px rgba(0,0,0,0.2)" : "0 2px 10px rgba(0,0,0,0.1)",
            }}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, x: index % 2 === 0 ? -200 : 200 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.3 }}
          >
            <motion.img
              src={service.img}
              alt={service.title}
              style={{
                ...styles.image,
                opacity: hoveredIndex === index ? 0.7 : 1,
                transform: hoveredIndex === index ? "scale(1.1)" : "scale(1)",
              }}
              whileHover={{ scale: 1.05 }}
            />
            <motion.div
              style={{
                ...styles.overlay,
                opacity: hoveredIndex === index ? 1 : 0,
                transform: hoveredIndex === index ? "scaleX(1) scaleY(1)" : "scaleX(0) scaleY(0)",
              }}
              initial={{ opacity: 0, scaleX: 0, scaleY: 0 }}
              animate={{ opacity: hoveredIndex === index ? 1 : 0, scaleX: hoveredIndex === index ? 1 : 0, scaleY: hoveredIndex === index ? 1 : 0 }}
              transition={{ opacity: 0.7, scaleX: 0.6, scaleY: 0.6 }}
            >
              <h2 style={styles.serviceTitle}>{service.title}</h2>
              <p style={styles.serviceDescription}>{service.description}</p>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Services;
