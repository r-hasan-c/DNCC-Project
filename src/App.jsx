import React, { useState } from 'react';
import { initialCarts } from './data/mockData';
import LandingPage from './pages/LandingPage';
import UserPanel from './pages/UserPanel';
import AdminPanel from './pages/AdminPanel';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [carts, setCarts] = useState(initialCarts);
  const [selectedCartId, setSelectedCartId] = useState('C001');

  const navigate = (page, cartId) => {
    setCurrentPage(page);
    if (cartId) setSelectedCartId(cartId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePayCart = (cartId) => {
    setCarts(prev =>
      prev.map(c => c.id === cartId ? { ...c, paid: true } : c)
    );
  };

  const handleResetCart = (cartId) => {
    setCarts(prev =>
      prev.map(c => c.id === cartId ? { ...c, paid: false } : c)
    );
  };

  const handleResetAll = () => {
    setCarts(prev => prev.map(c => ({ ...c, paid: false })));
  };

  const handleRemoveCart = (cartId) => {
    setCarts(prev => prev.filter(c => c.id !== cartId));
  };

  const handleAddCart = (newCart) => {
    setCarts(prev => [...prev, newCart]);
  };

  const commonProps = { navigate, carts, setCarts };

  return (
    <div className="min-h-screen">
      {currentPage === 'landing' && (
        <LandingPage key="landing" {...commonProps} />
      )}
      {currentPage === 'user' && (
        <UserPanel
          key="user"
          {...commonProps}
          selectedCartId={selectedCartId}
          setSelectedCartId={setSelectedCartId}
          onPayCart={handlePayCart}
          onResetCart={handleResetCart}
        />
      )}
      {currentPage === 'admin' && (
        <AdminPanel
          key="admin"
          {...commonProps}
          onRemoveCart={handleRemoveCart}
          onAddCart={handleAddCart}
          onResetAll={handleResetAll}
        />
      )}
    </div>
  );
}
