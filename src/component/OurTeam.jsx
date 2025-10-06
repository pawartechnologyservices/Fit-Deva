import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram, faLinkedin, faYoutube, faPinterest } from '@fortawesome/free-brands-svg-icons';
import { motion } from 'framer-motion';

const OurTeam = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const teamMembers = [
    {
      id: 1,
      name: 'Merry Joe',
      role: 'Weight loss Coach',
      image: 'https://t.commonsupport.com/mv-richard/images/resource/team-3.jpg',
      social: ['linkedin', 'facebook', 'instagram']
    },
    {
      id: 2,
      name: 'John Smith',
      role: 'Fitness Trainer',
      image: 'https://t.commonsupport.com/mv-richard/images/resource/team-1.jpg',
      social: ['linkedin', 'facebook', 'instagram']
    },
    {
      id: 3,
      name: 'Sarah Wilson',
      role: 'Nutrition Specialist',
      image: 'https://t.commonsupport.com/mv-richard/images/resource/team-4.jpg',
      social: ['linkedin', 'facebook', 'instagram']
    },
    {
      id: 4,
      name: 'Mike Johnson',
      role: 'Yoga Instructor',
      image: 'https://t.commonsupport.com/mv-richard/images/resource/team-2.jpg',
      social: ['linkedin', 'facebook', 'instagram']
    }
  ];

  return (
    <div style={styles.teamSection}>
      <motion.p
        style={styles.supportText}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        support
      </motion.p>

      <motion.h2
        style={styles.sectionTitle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        Our Team
      </motion.h2>

      <motion.p
        style={styles.sectionSubtitle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        Meet Our Professional Employee
      </motion.p>

      <motion.div
        style={styles.teamGrid}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        {teamMembers.map((member, index) => (
          <motion.div
            key={member.id}
            style={styles.teamCard}
            onMouseEnter={() => setHoveredCard(member.id)}
            onMouseLeave={() => setHoveredCard(null)}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: index * 0.2 }} // Delay for each card
          >
            <div style={styles.imageContainer}>
              <img src={member.image} alt={member.name} style={styles.memberImage} />
              
              {/* Image Overlay */}
              <div style={styles.imageOverlay}>
                <h3 style={styles.overlayName}>{member.name.split(' ')[0]}</h3>
              </div>
              
              {/* Hover Overlay with Animation */}
              {hoveredCard === member.id && (
                <div style={{
                  ...styles.hoverOverlay,
                  animation: 'fadeInUp 0.5s ease-out forwards'
                }}>
                  <div style={styles.socialIconsContainer}>
                    {member.social.map((social, index) => (
                      <a 
                        key={social} 
                        href="#"
                        style={{
                          ...styles.socialIconLink,
                          animation: `fadeIn 0.5s ease-out ${index * 0.15 + 0.4}s forwards`,
                          opacity: 0,
                          transform: 'translateY(10px)',
                        }}
                      >
                        <FontAwesomeIcon 
                          icon={getSocialIcon(social)} 
                          style={styles.socialIcon} 
                        />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Info Container with hover effect */}
            <div 
              style={{
                ...styles.infoContainer, 
                backgroundColor: hoveredCard === member.id ? '#fff' : '#730225', // Hover effect for background
                color: hoveredCard === member.id ? '#730225' : '#fff', // Hover effect for text color
                transition: 'background-color 1s ease, color 0.7s ease' // Fade-in effect for color and background
              }}
            >
              <div style={styles.infoWrapper}>
                <h3 style={styles.memberName}>{member.name}</h3>
                <p style={styles.memberRole}>{member.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* CSS Animation Definition */}
      <style jsx>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: scaleY(0);
            background-color: transparent;
          }
          100% {
            opacity: 1;
            transform: scaleY(1);
            background-color: rgba(115, 2, 37, 0.7);
          }
        }

        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

// Get the FontAwesome icon based on the social network
const getSocialIcon = (social) => {
  switch (social) {
    case 'facebook':
      return faFacebook;
    case 'twitter':
      return faTwitter;
    case 'instagram':
      return faInstagram;
    case 'linkedin':
      return faLinkedin;
    case 'youtube':
      return faYoutube;
    case 'pinterest':
      return faPinterest;
    default:
      return null;
  }
};

const styles = {
  teamSection: {
    padding: '80px 20px',
    backgroundColor: '#fff',
    textAlign: 'center',
    fontFamily: "'Arial', sans-serif",
    maxWidth: '1400px',
    margin: '0 auto',
  },
  supportText: {
    fontSize: '1.5rem',
    color: '#730225',
    letterSpacing: '2px',
    marginBottom: '0',
    marginTop: '-30px',
    fontFamily: "'Parisienne', cursive",
  },
  sectionTitle: {
    fontSize: '3rem',
    color: '#730225',
    fontWeight: 'bold',
    letterSpacing: '1px',
    marginBottom: '10px',
    marginTop: '10px',    
    fontFamily: "'Parisienne', cursive",
  },
  sectionSubtitle: {
    fontSize: '1.1rem',
    color: '#B76A7A',
    marginBottom: '30px',
    marginTop: '-20px',
    lineHeight: '1.6',
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: '400',
  },
  teamGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px',
    width: '100%',
  },
  teamCard: {
    backgroundColor: '#fff',
    borderRadius: '0',
    overflow: 'hidden',
    position: 'relative',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease',
    cursor: 'pointer',
  },
  imageContainer: {
    width: '100%',
    height: '320px',
    overflow: 'hidden',
    position: 'relative',
  },
  memberImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.3s ease',
  },
  hoverOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0, // Initial state for animation
    transform: 'scaleY(0)', // Initial state for animation (not visible)
  },
  socialIconsContainer: {
    display: 'flex',
    gap: '15px',
  },
  socialIconLink: {
    display: 'inline-block',
    transition: 'transform 0.3s ease',
  },
  socialIcon: {
    width: '30px',
    height: '30px',
    color: '#fff',
    transition: 'transform 0.3s ease',
  },
  infoContainer: {
    padding: '15px',
    textAlign: 'center',
    borderTop: '3px solid #730225',
  },
  infoWrapper: {
    padding: '10px',
  },
  memberName: {
    fontSize: '1.3rem',
    margin: '0 0 5px',
    fontWeight: '600',
    fontFamily: 'cursive',
  },
  memberRole: {
    fontSize: '1rem',
    margin: 0,
  },
};

export default OurTeam;
