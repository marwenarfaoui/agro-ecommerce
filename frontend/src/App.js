import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import { useCart } from './contexts/CartContext';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import './App.css';

function Navbar() {
  const { items } = useCart();
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">🌱 Agro ECommerce</Link>
        <Link to="/cart" className="cart-link">
          🛒 Cart ({items.length})
        </Link>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <CartProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
        </Routes>
      </CartProvider>
    </Router>
  );
}

export default App;
