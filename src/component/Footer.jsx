import '@fortawesome/fontawesome-free/css/all.min.css';
const Footer = () => {
  const footerStyles = {
    footer: {
      backgroundColor: '#fafafa',
      color: '#730225',
      padding: '40px 20px',
      fontFamily: "'Arial', sans-serif",
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '30px',
    },
    logoSection: {
      marginBottom: '20px',
    },
    logo: {
      fontSize: '60px',
      fontWeight: 'bold',
      color: '#730225',
      marginBottom: '-15px',
      marginTop: '10px',
      display: 'block',
      fontFamily: "'Parisienne', cursive",
    },
    tagline: {
      fontSize: '14px',
      lineHeight: '1.6',
      marginBottom: '20px',
    },
    socialIcons: {
      display: 'flex',
      gap: '15px',
      
      justifyContent: 'start',
      marginTop: '20px',
    },
    socialIcon: {
      fontSize: '20px',
     
      color: '#730225', // Changed from #ecf0f1 to match your theme
      transition: 'color 0.3s',
      cursor: 'pointer',
      '&:hover': {
        color: '#f39c12',
      },
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '20px',
      color: '#730225',
      position: 'relative',
      paddingBottom: '10px',
      textAlign: 'center',
      '&::after': {
        content: '""',
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        bottom: '0',
        width: '50px',
        height: '2px',
        backgroundColor: '#f39c12',
      },
    },
    linkList: {
      listStyle: 'none',
      padding: '0',
    },
    linkItem: {
      marginBottom: '10px',
      textAlign: 'center',
    },
    link: {
      color: '#730225',
      textDecoration: 'none',
      fontSize: '14px',
      transition: 'color 0.3s',
     
      '&:hover': {
        color: '#f39c12',
      },
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '15px',
      fontSize: '14px',
    },
    contactIcon: {
      marginRight: '10px',
      color: '#730225',
      width: '20px',
      textAlign: 'center',
    },
    newsletter: {
      marginTop: '20px',
      marginRight:'180px'
    },
    input: {
      width: '100%',
      padding: '10px',
      marginBottom: '10px',
      border: 'none',
      borderRadius: '4px',
      fontSize: '14px',
    },
    subscribeBtn: {
      backgroundColor: '#f39c12',
      color: '#fff',
      border: 'none',
      padding: '10px 15px',
      borderRadius: '4px',
      cursor: 'pointer',
      fontWeight: 'bold',
      transition: 'background-color 0.3s',
      '&:hover': {
        backgroundColor: '#e67e22',
      },
    },
    copyright: {
      textAlign: 'center',
      paddingTop: '30px',
      marginTop: '30px',
      borderTop: '1px solid #34495e',
      fontSize: '14px',
      color: '#730225',
    },
  };

  return (
    <footer style={footerStyles.footer}>
      <div style={footerStyles.container}>
        {/* About Section */}
        <div>
          <div style={footerStyles.logoSection}>
            <span style={footerStyles.logo}>FitDiva</span>
            <p style={footerStyles.tagline}>
              Empowering you to live a healthier, fitter, and more vibrant life through innovative wellness solutions.
            </p>
          </div>
          
        {/* Social Media Icons */}
<div style={footerStyles.socialIcons}>
            <a href="#" style={footerStyles.socialIcon}>
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" style={footerStyles.socialIcon}>
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" style={footerStyles.socialIcon}>
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" style={footerStyles.socialIcon}>
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="#" style={footerStyles.socialIcon}>
              <i className="fab fa-youtube"></i>
            </a>
          </div>
      
          
        </div>

        {/* Quick Links */}
        <div>
          <h3 style={footerStyles.sectionTitle}>Quick Links</h3>
          <ul style={footerStyles.linkList}>
            <li style={footerStyles.linkItem}><a href="#" style={footerStyles.link}>Home</a></li>
            <li style={footerStyles.linkItem}><a href="#" style={footerStyles.link}>About Us</a></li>
            <li style={footerStyles.linkItem}><a href="#" style={footerStyles.link}>Services</a></li>
            <li style={footerStyles.linkItem}><a href="#" style={footerStyles.link}>Products</a></li>
            <li style={footerStyles.linkItem}><a href="#" style={footerStyles.link}>Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 style={footerStyles.sectionTitle}>Our Services</h3>
          <ul style={footerStyles.linkList}>
            <li style={footerStyles.linkItem}><a href="#" style={footerStyles.link}>Personalized Wellness</a></li>
            <li style={footerStyles.linkItem}><a href="#" style={footerStyles.link}>Corporate Wellness</a></li>
            <li style={footerStyles.linkItem}><a href="#" style={footerStyles.link}>Face Yoga</a></li>
            <li style={footerStyles.linkItem}><a href="#" style={footerStyles.link}>Naturopathy</a></li>
            <li style={footerStyles.linkItem}><a href="#" style={footerStyles.link}>Online Coaching</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 style={footerStyles.sectionTitle}>Contact Us</h3>
          <div style={footerStyles.contactItem}>
            <span style={footerStyles.contactIcon}>
              <i className="fas fa-map-marker-alt"></i>
            </span>
            <span>123 Wellness St, Fitness City, FC 12345</span>
          </div>
          <div style={footerStyles.contactItem}>
            <span style={footerStyles.contactIcon}>
              <i className="fas fa-phone-alt"></i>
            </span>
            <span>+1 (234) 567-8900</span>
          </div>
          <div style={footerStyles.contactItem}>
            <span style={footerStyles.contactIcon}>
              <i className="fas fa-envelope"></i>
            </span>
            <span>info@fitdiva.com</span>
          </div>

         
        </div>
      </div>

      {/* Copyright */}
      <div style={footerStyles.copyright}>
        &copy; {new Date().getFullYear()} FitDiva. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;