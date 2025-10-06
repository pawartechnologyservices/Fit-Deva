import React from 'react';
import './App.css';
import { CartProvider } from './component/CartContext';
import Aboutus from './component/Aboutus';
import ChatWidget from './component/ChatWidget';
import ContactPage from './component/Contact';
import Footer from './component/Footer';
import Navbar from './component/Navbar';
import OurTeam from './component/OurTeam';
import Products from './component/Products';
import ProductSlider from './component/Productslider';
import Services from './component/Services';
import SocialMediaFAB from './component/socialmediafad';
import Testimonial from './component/Testimonial';

function App() {
  return (
    <CartProvider>
      <div className="app-container">
        <Navbar />
        <ProductSlider />
        <Aboutus />
        <Products />
        <Services />
        <OurTeam />
        <Testimonial />
        <ContactPage />
        <Footer />
        <ChatWidget />
        <SocialMediaFAB />
      </div>
    </CartProvider>
  );
}

export default App;