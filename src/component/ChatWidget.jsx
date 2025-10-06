import React, { useState } from 'react';
import { FaCommentDots, FaTimes, FaPaperPlane, FaReply, FaTrash } from 'react-icons/fa';
import { IoSend } from 'react-icons/io5';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isRotated, setIsRotated] = useState(false); // State for rotation animation
  
  // Sample auto-replies
  const autoReplies = [
    "Thanks for your message!",
    "We'll get back to you soon.",
    "Can you provide more details?",
    "Our team is reviewing your query."
  ];

  const toggleChat = () => setIsOpen(!isOpen);
 

  const closeChat = () => {
    setIsRotated(true); // Trigger rotation
    setTimeout(() => {
      setIsOpen(false);
      setIsRotated(false); // Reset rotation after animation
    }, 300); // Match this duration with the CSS transition
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    
    // Add user message
    const userMessage = {
      text: newMessage,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages([...messages, userMessage]);
    setNewMessage('');
    
    // Add auto-reply after 1 second
    setTimeout(() => {
      const botReply = {
        text: autoReplies[Math.floor(Math.random() * autoReplies.length)],
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botReply]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  // Styles
  const chatButtonStyles = {
    position: 'fixed',
    bottom: '20px',
    left: '20px',
    backgroundColor: 'white',
    color: '#730225',
    padding: '12px 20px',
    borderRadius: '30px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    zIndex: 1000,
    transition: 'all 0.3s ease',
    ':hover': {
      backgroundColor: '#27ae60',
      transform: 'translateY(-2px)'
    }
  };

  const chatPopupStyles = {
    position: 'fixed',
    bottom: '80px',
    left: '20px',
    width: 'calc(100% - 40px)',
    maxWidth: '320px',
    height: '400px',
    backgroundColor: 'white',
    borderRadius: '10px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
    zIndex: 1001,
    display: isOpen ? 'flex' : 'none',
    flexDirection: 'column',
    overflow: 'hidden'
  };

  const chatHeaderStyles = {
    backgroundColor: '#730225',
    color: 'white',
    padding: '15px',
    position: 'relative',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };
  const closeButtonStyles = {
    background: 'transparent',
    border: 'none',
    color: 'white',
    fontSize: '20px',
    cursor: 'pointer',
    padding: '0', // Remove padding
    margin: '0',
    transition: 'transform 0.3s ease',
    transform: isRotated ? 'rotate(90deg)' : 'rotate(0deg)',
    outline: 'none', // Remove focus outline
    ':hover': {
      color: 'white', // Ensure color stays white
      background: 'transparent', // Ensure no background
      opacity: 0.8
    },
    ':active': {
      background: 'transparent' // Ensure no background when clicked
    }
  };
  
  const headerContentStyles = {
    flex: 1
  };

  const chatBodyStyles = {
    padding: '15px',
    flexGrow: 1,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    backgroundColor: '#f5f5f5'
  };

  const messageStyles = {
    maxWidth: '80%',
    padding: '8px 12px',
    borderRadius: '15px',
    fontSize: '14px',
    wordBreak: 'break-word'
  };

  const userMessageStyles = {
    ...messageStyles,
    alignSelf: 'flex-end',
    backgroundColor: '#730225',
    color: 'white',
    borderBottomRightRadius: '5px'
  };

  const botMessageStyles = {
    ...messageStyles,
    alignSelf: 'flex-start',
    backgroundColor: 'white',
    color: '#333',
    borderBottomLeftRadius: '5px',
    boxShadow: '0 1px 1px rgba(0,0,0,0.1)'
  };

  const chatFooterStyles = {
    padding: '10px',
    borderTop: '1px solid #eee',
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
    backgroundColor: 'white'
  };

  const inputStyles = {
    flex: 1,
    padding: '12px 15px',
    borderRadius: '30px',
    border: '1px solid #ddd',
    outline: 'none',
    fontSize: '14px',
    backgroundColor: '#f5f5f5',
    color: '#000',
    ':focus': {
      borderColor: '#2ecc71'
    }
  };

  const sendButtonStyles = {
    backgroundColor: newMessage.trim() ? '#730225' : '#cccccc',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: newMessage.trim() ? 'pointer' : 'default',
    transition: 'background-color 0.2s ease'
  };

  return (
    <>
      {/* Chat Button */}
      <div 
        style={chatButtonStyles} 
        onClick={toggleChat}
        className="chat-button"
      >
        <FaCommentDots />
        <span>Chat with us</span>
      </div>
      
      {/* Chat Popup */}
      <div style={chatPopupStyles} className="chat-popup">
        <div style={chatHeaderStyles} className="chat-header">
          <div style={headerContentStyles}>
            <h3 style={{ margin: '0 0 5px 0', fontSize: '20px', fontFamily: "'Parisienne', cursive" }}>Hi there</h3>
            <p style={{ margin: 0, fontSize: '14px' }}>How can we help you?</p>
          </div>
          <div>
            <button 
              style={closeButtonStyles} 
              onClick={closeChat}
              title="Close chat"
              aria-label="Close chat"
            >
              <FaTimes />
            </button>
          </div>
        </div>
        
        <div style={chatBodyStyles} className="chat-body">
          {messages.length === 0 ? (
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center',
              height: '100%',
              color: '#777',
              textAlign: 'center'
            }}>
              <FaReply style={{ fontSize: '24px', marginBottom: '10px', opacity: 0.5 }} />
              <p>We reply immediately</p>
              <p>Start the conversation</p>
            </div>
          ) : (
            messages.map((message, index) => (
              <div 
                key={index} 
                style={message.sender === 'user' ? userMessageStyles : botMessageStyles}
              >
                {message.text}
                <div style={{ 
                  fontSize: '10px', 
                  textAlign: message.sender === 'user' ? 'right' : 'left',
                  marginTop: '5px',
                  opacity: 0.7
                }}>
                  {message.timestamp}
                </div>
              </div>
            ))
          )}
        </div>
        
        <div style={chatFooterStyles} className="chat-footer">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            style={inputStyles}
          />
          <button 
            style={sendButtonStyles} 
            onClick={sendMessage}
            disabled={!newMessage.trim()}
          >
            <IoSend style={{ fontSize: '18px' }} />
          </button>
        </div>
      </div>
    </>
  );
};

export default ChatWidget;