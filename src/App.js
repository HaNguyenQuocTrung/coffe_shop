import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Order from './components/Order';
import Reservation from './components/Reservation';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (item) => {
    const existingItem = cartItems.find(i => i.id === item.id);
    if (existingItem) {
      setCartItems(cartItems.map(i =>
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      ));
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    setCartItems(cartItems.filter(i => i.id !== itemId));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCartItems(cartItems.map(i =>
        i.id === itemId ? { ...i, quantity } : i
      ));
    }
  };

  return (
    <div className="app">
      <Header 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        cartCount={cartItems.length}
        onCartClick={() => setShowCart(!showCart)}
      />

      {showCart && (
        <Order 
          cartItems={cartItems}
          onRemove={removeFromCart}
          onUpdateQuantity={updateQuantity}
          onClose={() => setShowCart(false)}
        />
      )}

      {activeSection === 'home' && <Hero setActiveSection={setActiveSection} />}
      {activeSection === 'menu' && <Menu onAddToCart={addToCart} />}
      {activeSection === 'order' && (
        <Order 
          cartItems={cartItems}
          onRemove={removeFromCart}
          onUpdateQuantity={updateQuantity}
          onClose={() => setActiveSection('home')}
        />
      )}
      {activeSection === 'reserve' && <Reservation />}

      <Footer />
    </div>
  );
}
