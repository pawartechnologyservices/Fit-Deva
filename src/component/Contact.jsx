import React from 'react';

const ContactUs = () => {
  // Add style tag to head for global input styles
  React.useEffect(() => {
    const styleTag = document.createElement('style');
    styleTag.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Parisienne&display=swap');
      
      input, input:focus, input:hover {
        color: white !important;
      }
      input::placeholder {
        color: rgba(255,255,255,0.7) !important;
      }
      
      /* Button hover effect */
      button:hover {
        background-color: white !important;
        color: #730225 !important;
      }

      /* Mobile styles */
      @media (max-width: 768px) {
        .contact-container {
          flex-direction: column;
        }
        .contact-left-side, 
        .contact-right-side {
          flex: 1 1 100% !important;
        }
        .contact-right-side {
          padding-left: 20px !important;
          padding-right: 20px !important;
        }
        .contact-right-content {
          padding: 40px 0 !important;
          max-width: 100% !important;
        }
        .contact-input-row {
          flex-direction: column !important;
          gap: 30px !important;
        }
        .contact-privacy-row {
          flex-direction: column !important;
          align-items: flex-start !important;
          gap: 20px !important;
        }
        .contact-heading {
          font-size: 1.2rem !important;
        }
        .contact-subheading {
          font-size: 2rem !important;
          margin: 5px 0 !important;
        }
      }
    `;
    document.head.appendChild(styleTag);
    
    return () => {
      document.head.removeChild(styleTag);
    };
  }, []);

  return (
    <div style={styles.container} className="contact-container">
      {/* Left Side - Image Background */}
      <div style={styles.leftSide} className="contact-left-side">
        <img 
          src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
          alt="Fitness background" 
          style={styles.leftImage}
        />
      </div>

      {/* Right Side - Form */}
      <div style={styles.rightSide} className="contact-right-side">
        <div style={styles.rightContent} className="contact-right-content">
          <div style={styles.textOverlay}>
            <h2 style={styles.heading} className="contact-heading">Contact Us</h2>
            <h3 style={styles.subheading} className="contact-subheading">Have questions?</h3>
            <h3 style={styles.subheading} className="contact-subheading">Get in touch!</h3>
          </div>

          <form style={styles.form}>
            <div style={styles.inputRow} className="contact-input-row">
              <input 
                type="text" 
                placeholder="Name" 
                style={{...styles.underlineInput, color: 'white'}} 
              />
              <input 
                type="text" 
                placeholder="Last Name" 
                style={{...styles.underlineInput, color: 'white'}} 
              />
            </div>

            <div style={styles.inputRow} className="contact-input-row">
              <input 
                type="email" 
                placeholder="Email" 
                style={{...styles.underlineInput, color: 'white'}} 
              />
              <input 
                type="tel" 
                placeholder="Phone" 
                style={{...styles.underlineInput, color: 'white'}} 
              />
            </div>

            <div style={styles.inputGroup}>
              <input 
                type="text" 
                placeholder="Message" 
                style={{...styles.underlineInput, color: 'white'}} 
              />
            </div>

            <div style={styles.privacyRow} className="contact-privacy-row">
              <button 
                type="submit" 
                style={{
                  ...styles.submitButton,
                  ':hover': {
                    backgroundColor: 'white',
                    color: '#730225'
                  }
                }}
              >
                Get in Touch
              </button>
              <div style={styles.checkboxContainer}>
                <input type="checkbox" id="privacy" style={styles.checkbox} />
                <label htmlFor="privacy" style={styles.checkboxLabel}>
                  I agree to the privacy policy.
                </label>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    minHeight: '600px',
    fontFamily: "'Arial', sans-serif",
  },
  leftSide: {
    flex: 1.3,
    overflow: 'hidden',
  },
  leftImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  rightSide: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#730225',
    paddingLeft: '120px',
  },
  rightContent: {
    maxWidth: '500px',
    padding: '60px 0',
  },
  textOverlay: {
    marginBottom: '60px',
  },
  heading: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '-10px',
    marginTop: '-10px',
    fontFamily: "'Parisienne', cursive",
  },
  subheading: {
    fontSize: '3rem',
    color: 'white',
    margin: '8px 0',
    fontFamily: "'Parisienne', cursive",
    fontWeight: 'normal',
  },
  form: {
    width: '100%',
  },
  inputRow: {
    display: 'flex',
    gap: '20px',
    marginBottom: '30px',
  },
  inputGroup: {
    marginBottom: '30px',
  },
  underlineInput: {
    flex: 1,
    border: 'none',
    borderBottom: '1px solid white',
    padding: '10px 0',
    fontSize: '16px',
    outline: 'none',
    transition: 'all 0.3s',
    backgroundColor: 'transparent',
    color: 'white',
  },
  privacyRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: '30px',
  },
  submitButton: {
    backgroundColor: '#730225',
    color: 'white',
    border: '1px solid white',
    padding: '12px 30px',
    borderRadius: '0',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  checkboxContainer: {
    display: 'flex',
    alignItems: 'center',
  },
  checkbox: {
    marginRight: '10px',
  },
  checkboxLabel: {
    fontSize: '14px',
    color: 'white',
  },
};

export default ContactUs;