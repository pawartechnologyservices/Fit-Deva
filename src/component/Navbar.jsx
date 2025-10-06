import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faUser, faShoppingBag, faTimes, faXmark, faBars } from '@fortawesome/free-solid-svg-icons';
import { useCart } from './CartContext';

const Navbar = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const [hoveredLink, setHoveredLink] = useState(null);
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  React.useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);

    return () => {
      window.removeEventListener('resize', checkIfMobile);
    };
  }, []);

  const handleMouseEnter = (index) => {
    setHoveredLink(index);
  };

  const handleMouseLeave = () => {
    setHoveredLink(null);
  };

  const toggleSearchBar = () => {
    setShowSearchBar(!showSearchBar);
  };

  const toggleCart = () => {
    setShowCart(!showCart);
  };

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const navItems = ['HOME', 'ABOUT US', 'SHOP', 'SERVICES', 'CONTACT'];

  return (
    <nav style={styles.navbar}>
      <div style={styles.navbarContainer}>
        {/* Mobile Hamburger Menu Button */}
        {isMobile && (
          <button 
            style={styles.mobileMenuButton}
            onClick={toggleMobileMenu}
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        )}

        {/* Brand Logo - Centered in mobile */}
        <div style={{
          ...styles.brandName,
          position: isMobile ? 'absolute' : 'absolute',
          left: isMobile ? '50%' : '50%',
          transform: 'translateX(-50%)'
        }}>FitDiva</div>
        
        {/* Desktop Navigation Links */}
        {!isMobile && (
          <ul style={styles.navbarLinks}>
            {navItems.map((item, index) => (
              <li key={index} style={styles.navItem}>
                <a 
                  href="#" 
                  style={{
                    ...styles.navLink,
                    ...(hoveredLink === index && styles.navLinkHover)
                  }}
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        )}
        
        {/* Icons - Right side */}
        <div style={styles.navIcons}>
          {/* Search input - only shown in desktop */}
          {!isMobile && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              position: 'relative',
              width: showSearchBar ? '200px' : '32px',
              transition: 'all 0.3s ease',
              justifyContent: 'flex-end'
            }}>
              <input 
                type="text" 
                placeholder="Search" 
                style={{
                  fontSize: '14px',
                  padding: '8px 32px 8px 12px',
                  borderRadius: '20px',
                  border: 'none',
                  outline: 'none',
                  width: '100%',
                  opacity: showSearchBar ? 1 : 0,
                  transition: 'all 0.3s ease',
                  backgroundColor: '#f0e6e1',
                  color: 'black',
                  position: 'absolute',
                  right: 0
                }} 
              />
              <button 
                style={{
                  ...styles.iconButton,
                  border: 'none',
                  position: 'relative',
                  zIndex: 2,
                  backgroundColor: 'transparent',
                  marginLeft: '15px'
                }} 
                onClick={toggleSearchBar}
              >
                <FontAwesomeIcon icon={faSearch} />
              </button>
            </div>
          )}
          
          {/* User icon - only shown in desktop */}
          {!isMobile && (
            <button style={styles.iconButton}>
              <FontAwesomeIcon icon={faUser} />
            </button>
          )}
          
          {/* Shopping cart - always shown */}
          <div style={{ position: 'relative' }}>
            <button 
              style={styles.iconButton}
              onClick={toggleCart}
            >
              <FontAwesomeIcon icon={faShoppingBag} />
              {cartItems.length > 0 && (
                <span style={styles.cartBadge}>{cartItems.reduce((total, item) => total + item.quantity, 0)}</span>
              )}
            </button>
            
            {showCart && (
              <div style={styles.cartDropdown}>
                <div style={styles.cartHeader}>
                  <h3 style={styles.cartTitle}>Your Cart</h3>
                  <button 
                    onClick={toggleCart}
                    style={styles.closeButton}
                  >
                    <FontAwesomeIcon icon={faTimes} />
                  </button>
                </div>
                
                <div style={styles.cartContent}>
                  <div style={styles.cartItemsContainer}>
                    {cartItems.length > 0 ? (
                      <div style={styles.cartItems}>
                        {cartItems.map(item => (
                          <div key={item.id} style={styles.cartItem}>
                            <div style={styles.cartItemImage}>
                              <img 
                                src={item.image} 
                                alt={item.name} 
                                style={styles.productImage}
                              />
                            </div>
                            <div style={styles.cartItemDetails}>
                              <div style={styles.cartItemHeader}>
                                <p style={styles.cartItemName}>{item.name}</p>
                                <button 
                                  onClick={() => removeFromCart(item.id)}
                                  style={styles.cartItemRemove}
                                >
                                  <FontAwesomeIcon icon={faXmark} />
                                </button>
                              </div>
                              <div style={styles.cartItemControls}>
                                <div style={styles.quantityControl}>
                                  <button 
                                    style={styles.quantityButton}
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  >
                                    -
                                  </button>
                                  <span style={styles.quantityValue}>{item.quantity}</span>
                                  <button 
                                    style={styles.quantityButton}
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  >
                                    +
                                  </button>
                                </div>
                                <p style={styles.cartItemPrice}>
                                  ${(item.price * item.quantity).toFixed(2)}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p style={styles.emptyCart}>Your cart is empty</p>
                    )}
                  </div>
                  
                  {cartItems.length > 0 && (
                    <div style={styles.cartFooter}>
                      <div style={styles.cartTotal}>
                        <p>Total: ${calculateTotal()}</p>
                      </div>
                      <div style={styles.cartButtons}>
                        <button style={styles.viewCartButton}>
                          View Cart
                        </button>
                        <button style={styles.checkoutButton}>
                          Proceed to Checkout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobile && showMobileMenu && (
        <div style={styles.mobileMenu}>
          <ul style={styles.mobileMenuList}>
            {navItems.map((item, index) => (
              <li key={index} style={styles.mobileMenuItem}>
                <a 
                  href="#" 
                  style={styles.mobileMenuLink}
                  onClick={toggleMobileMenu}
                >
                  {item}
                </a>
              </li>
            ))}
            {/* Mobile-only icons */}
            <li style={styles.mobileMenuItem}>
              <button 
                style={{ 
                  ...styles.mobileMenuLink, 
                  background: 'none', 
                  border: 'none', 
                  width: '100%', 
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
                onClick={() => {
                  toggleSearchBar();
                  toggleMobileMenu();
                }}
              >
                <FontAwesomeIcon icon={faSearch} />
                Search
              </button>
            </li>
            <li style={styles.mobileMenuItem}>
              <button 
                style={{ 
                  ...styles.mobileMenuLink, 
                  background: 'none', 
                  border: 'none', 
                  width: '100%', 
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
                onClick={toggleMobileMenu}
              >
                <FontAwesomeIcon icon={faUser} />
                Account
              </button>
            </li>
          </ul>
        </div>
      )}
    
      <style jsx global>{`
        input[type="text"] {
          color: black !important;
        }
        input[type="text"]::placeholder {
          color: #888888 !important;
        }
      `}</style>
    </nav>
  );
};
const styles = {
  navbar: {
    width: '99%',
    backgroundColor: '#f9f3f0',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    padding: '10px 20px',
    position: 'fixed',
    top: 0,
    left: 0,
    zIndex: 1000,
  },
  navbarContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
    position: 'relative'
  },
  mobileMenuButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '24px',
    color: '#730225',
    padding: '8px',
    zIndex: 1002,
  },
  navbarLinks: {
    display: 'flex',
    listStyle: 'none',
    gap: '35px',
    margin: 0,
    padding: 0,
    marginLeft: '-90px'
  },
  navItem: {
    fontWeight: '500',
    fontSize: '16px',
  },
  navLink: {
    textDecoration: 'none',
    color: '#730225',
    transition: 'all 0.3s ease',
    display: 'inline-block',
    padding: '5px 0',
    position: 'relative',
    fontFamily: 'Cormorant Garamond', 
  },
  navLinkHover: {
    fontWeight: 'bold',
    transform: 'scale(1.1)',
  },
  brandName: {
    fontSize: '40px',
    fontWeight: 'bolder',
    color: '#730225',
    fontFamily: "'Dancing Script', cursive",
  },
  navIcons: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  iconButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    outline:'none',
    fontSize: '18px',
    color: '#730225',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: '-5px',
    right: '-5px',
    backgroundColor: '#730225',
    color: 'white',
    borderRadius: '50%',
    width: '18px',
    height: '18px',
    fontSize: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  mobileMenu: {
    position: 'fixed',
    top: '60px',
    left: 0,
    width: '100%',
    backgroundColor: '#f9f3f0',
    // boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    zIndex: 999,
  },
  mobileMenuList: {
    listStyle: 'none',
    padding: '20px',
    margin: 0,
  },
  mobileMenuItem: {
    padding: '15px 0',
    borderBottom: '1px solid #e0d0d0',
  },
  mobileMenuLink: {
    textDecoration: 'none',
    color: '#730225',
    fontSize: '18px',
    fontWeight: '500',
    fontFamily: 'Cormorant Garamond',
    display: 'block',
    width: '100%',
  },
  cartDropdown: {
    position: 'absolute',
    top: '100%',
    right: 0,
    width: '350px',
    backgroundColor: 'white',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
    borderRadius: '4px',
    padding: '0',
    zIndex: 1001,
    marginTop: '10px',
    display: 'flex',
    flexDirection: 'column',
    maxHeight: '80vh',
  },
  cartContent: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  cartItemsContainer: {
    flex: 1,
    overflowY: 'auto',
    padding: '15px',
  },
  cartItems: {
    maxHeight: 'calc(70vh - 150px)',
    overflowY: 'auto',
  },
  cartItem: {
    display: 'flex',
    gap: '15px',
    padding: '10px 0',
    borderBottom: '1px solid #f5f5f5',
    position: 'relative',
  },
  cartItemImage: {
    width: '70px',
    height: '70px',
    flexShrink: 0,
  },
  productImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '4px',
  },
  cartItemDetails: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  cartItemHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cartItemName: {
    margin: 0,
    color: '#333',
    fontWeight: '500',
    fontSize: '14px',
    flex: 1,
  },
  cartItemRemove: {
    background: 'none',
    border: 'none',
    color: '#888',
    cursor: 'pointer',
    fontSize: '14px',
    padding: '0 0 0 10px',
  },
  cartItemControls: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    padding: '4px 8px',
  },
  quantityButton: {
    background: 'none',
    border: 'none',
    color: '#730225',
    cursor: 'pointer',
    fontSize: '14px',
    width: '20px',
    height: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityValue: {
    minWidth: '20px',
    textAlign: 'center',
  },
  cartItemPrice: {
    margin: 0,
    color: '#730225',
    fontWeight: '600',
    fontSize: '14px',
  },
  cartFooter: {
    position: 'sticky',
    bottom: 0,
    backgroundColor: 'white',
    padding: '15px',
    borderTop: '1px solid #eee',
    boxShadow: '0 -2px 5px rgba(0,0,0,0.05)',
  },
  cartTotal: {
    textAlign: 'right',
    padding: '15px 0',
    borderTop: '1px solid #eee',
    marginTop: '10px',
    fontWeight: 'bold',
    color: '#730225'
  },
  cartButtons: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginTop: '15px'
  },
  viewCartButton: {
    backgroundColor: 'white',
    color: '#730225',
    border: '1px solid #730225',
    padding: '10px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'all 0.3s ease',
  },
  checkoutButton: {
    backgroundColor: '#730225',
    color: 'white',
    border: '1px solid #730225',
    padding: '10px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'all 0.3s ease',
  },
  emptyCart: {
    textAlign: 'center',
    color: '#666',
    padding: '20px 0'
  }
};

export default Navbar;