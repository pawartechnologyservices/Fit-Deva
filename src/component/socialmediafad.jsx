import React from 'react';
import '../component/socialmediafad.css';
import { FaWhatsapp, FaPhoneAlt, FaRegComment } from 'react-icons/fa'; // Import phone and message icons

function SocialMediaFAB() {
  return (
    <div className="fab-container">
      {/* Contact Us Button */}
      <div className="fab-button">
        +
      </div>
      <ul className="fab-icons">
        <li style={{ '--i': 2 }}>
          {/* <a href="tel:+1234567890" target="_blank" rel="noopener noreferrer"> */}
            <a>
            <FaPhoneAlt />
          </a>
        </li>
        <li style={{ '--i': 1 }}>
          {/* <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer"> */}
          <a>
            <FaWhatsapp />
          </a>
        </li>
        <li style={{ '--i': 3 }}>
          {/* <a href="sms:+1234567890" target="_blank" rel="noopener noreferrer"> */}
          <a>
            <FaRegComment />
          </a>
        </li>
      </ul>
    </div>
  );
}

export default SocialMediaFAB;
