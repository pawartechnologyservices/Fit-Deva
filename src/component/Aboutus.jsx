import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import aboutImage from '../assets/selena.webp';

const AboutUs = () => {
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [isImageHovered, setIsImageHovered] = useState(false);

  // Intersection observer for scroll-based animations
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: false
  });

  const paragraphText = "FitDiva will offer a holistic wellness service that merges naturopathy, yoga, and pilates to promote youth wellness and overall well-being. With a strong focus on internal health and physical fitness, the brand will cater to people looking to lead a healthier, more balanced lifestyle.";
  const paragraphWords = paragraphText.split(" ");

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.05
      }
    }
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3
      }
    }
  };

  const imageVariants = {
    hidden: { 
      x: -100,
      opacity: 0,
      scale: 0.8
    },
    visible: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.8
      }
    }
  };

  const buttonVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        delay: 0.8,
        duration: 0.8,
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section
      ref={ref}
      style={{
        backgroundColor: '#f9f3f0',
        padding: '4rem 0',
        width: '100%',
        position: 'relative',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          maxWidth: '1250px',
          margin: '0 auto',
          padding: '0 1.5rem',
          gap: '1rem',
          '@media (max-width: 768px)': {
            flexDirection: 'column',
            gap: '1.5rem',
            padding: '0 1rem',
          },
        }}
        className="about-container" // Added class for media queries
      >
        {/* Image container */}
        <motion.div
          style={{
            flex: 1,
            overflow: 'hidden',
            boxShadow: isImageHovered ? '0 8px 24px rgba(0,0,0,0.15)' : '0 4px 12px rgba(0,0,0,0.1)',
            maxHeight: '620px',
            marginLeft: '-1rem',
            minWidth: '45%',
            transition: 'all 0.3s ease',
            transform: isImageHovered ? 'translateY(-5px)' : 'none',
          }}
          className="about-image-container" // Added class for media queries
          onMouseEnter={() => setIsImageHovered(true)}
          onMouseLeave={() => setIsImageHovered(false)}
          variants={imageVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <img
            src={aboutImage}
            alt="Mental health awareness"
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              objectFit: 'cover',
              transition: 'transform 0.5s ease',
              transform: isImageHovered ? 'scale(1.03)' : 'scale(1)',
            }}
          />
        </motion.div>

        {/* Text container */}
        <motion.div
          style={{
            flex: 1,
            textAlign: 'left',
            padding: '0 0 0 2rem',
            minWidth: '10%',
            marginRight: '-4rem',
          }}
          className="about-text-container" // Added class for media queries
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.p
            style={{
              fontSize: '1.5rem',
              color: '#730225',
              letterSpacing: '2px',
              marginBottom: '6rem',
              fontFamily: "'Parisienne', cursive",
            }}
            className="about-title" // Added class for media queries
            variants={wordVariants}
          >
            About Us
          </motion.p>

          <motion.div
            style={{
              marginBottom: '1rem',
            }}
            className="about-headings" // Added class for media queries
            variants={containerVariants}
          >
            <motion.h1
              style={{
                fontSize: '3.5rem',
                fontWeight: 400,
                lineHeight: 1.2,
                color: '#B76A7A',
                fontFamily: "'Dancing Script', cursive",
                marginBottom: '5rem',
                marginTop: '-5rem'
              }}
              variants={wordVariants}
            >
              Make an impact on
            </motion.h1>
            <motion.h1
              style={{
                fontSize: '3.5rem',
                fontWeight: 600,
                lineHeight: 1.2,
                color: '#730225',
                fontFamily: "'Dancing Script', cursive",
                marginBottom: '2rem',
                marginTop: '-5rem'
              }}
              variants={wordVariants}
            >
              mental health
            </motion.h1>
          </motion.div>

          <motion.div
            style={{
              fontSize: '1.2rem',
              lineHeight: 1.6,
              color: '#555',
              marginBottom: '1.5rem',
              fontFamily: 'Cormorant Garamond',
              display: 'flex',
              flexWrap: 'wrap'
            }}
            className="about-paragraph" // Added class for media queries
            variants={containerVariants}
          >
            {paragraphWords.map((word, index) => (
              <motion.span
                key={index}
                variants={wordVariants}
                style={{ marginRight: '5px' }}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>

          <motion.button
            style={{
              backgroundColor: isButtonHovered ? 'transparent' : '#730225',
              color: isButtonHovered ? '#730225' : 'white',
              border: '2px solid #730225',
              padding: '0.6rem 1.8rem',
              borderRadius: '0',
              fontSize: '1rem',
              fontWeight: 'bold',
              fontFamily: 'Cormorant Garamond',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              transform: isButtonHovered ? 'translateY(-2px)' : 'none',
            }}
            className="about-button" // Added class for media queries
            onMouseEnter={() => setIsButtonHovered(true)}
            onMouseLeave={() => setIsButtonHovered(false)}
            variants={buttonVariants}
          >
            LEARN MORE
          </motion.button>
        </motion.div>
      </div>

      {/* Add CSS in JS for media queries */}
      <style jsx>{`
        @media (max-width: 768px) {
          .about-container {
            flex-direction: column;
            gap: 1.5rem;
            padding: 0 1rem;
          }
          
          .about-image-container {
            margin-left: 0;
            min-width: 100%;
            max-height: 400px;
          }
          
          .about-text-container {
            padding: 0;
            margin-right: 0;
            text-align: center;
          }
          
          .about-title {
            margin-bottom: 2rem !important;
          }
          
          .about-headings h1 {
            font-size: 2.5rem !important;
            margin-bottom: 2rem !important;
            margin-top: 0 !important;
          }
          
          .about-paragraph {
            justify-content: center;
            font-size: 1rem !important;
          }
        }
        
        @media (max-width: 480px) {
          .about-headings h1 {
            font-size: 2rem !important;
          }
          
          .about-paragraph {
            font-size: 0.9rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutUs;