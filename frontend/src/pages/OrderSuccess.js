import React from 'react';
import { useNavigate } from 'react-router-dom';

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="success-page">
      <div className="success-message">
        <h1>✅ Order Confirmed!</h1>
        <p>Your order has been successfully placed.</p>
        <p>You will receive an email confirmation shortly.</p>
        <button onClick={() => navigate('/')}>Continue Shopping</button>
      </div>
    </div>
  );
};

export default OrderSuccess;
