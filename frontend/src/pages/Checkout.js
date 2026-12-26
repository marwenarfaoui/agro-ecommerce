import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { createOrder, createPaymentIntent } from '../services/api';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import './Checkout.css';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = ({ order }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);

    try {
      const response = await stripe.confirmCardPayment(order.clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)
        }
      });

      if (response.paymentIntent.status === 'succeeded') {
        alert('Payment successful!');
        navigate('/order-success');
      } else {
        alert('Payment failed');
      }
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form className="payment-form" onSubmit={handleSubmit}>
      <label className="checkout-label">Card details</label>
      <div className="card-field">
        <CardElement options={{ style: { base: { fontSize: '16px', color: '#24352a', '::placeholder': { color: '#8a958d' } } } }} />
      </div>
      <p className="secure-note"><span aria-hidden="true">🔒</span> Secure payment powered by Stripe</p>
      <button type="submit" disabled={!stripe || processing} className="pay-btn">
        {processing ? 'Processing payment...' : `Pay €${Number(order.totalAmount).toFixed(2)}`}
      </button>
    </form>
  );
};

const OrderSummary = ({ items, totalAmount }) => (
  <aside className="order-summary">
    <div className="summary-title">
      <h2>Your order</h2>
      <span>{items.length} {items.length === 1 ? 'item' : 'items'}</span>
    </div>
    <div className="summary-items">
      {items.map((item) => (
        <div className="summary-item" key={item.id}>
          <div className="summary-thumb">
            {item.imageUrl ? <img src={item.imageUrl} alt="" /> : <span aria-hidden="true">🌱</span>}
            <b>{item.quantity}</b>
          </div>
          <div className="summary-item-info">
            <strong>{item.name}</strong>
            <span>€{Number(item.price).toFixed(2)} / {item.unit}</span>
          </div>
          <strong className="summary-item-price">€{(item.price * item.quantity).toFixed(2)}</strong>
        </div>
      ))}
    </div>
    <div className="summary-totals">
      <div><span>Subtotal</span><span>€{totalAmount.toFixed(2)}</span></div>
      <div><span>Delivery</span><span className="delivery-included">Included</span></div>
      <div className="summary-grand-total"><strong>Total</strong><strong>€{totalAmount.toFixed(2)}</strong></div>
    </div>
    <p className="summary-footnote"><span aria-hidden="true">♧</span> Locally sourced. Carefully packed.</p>
  </aside>
);

const Checkout = () => {
  const { items, totalAmount } = useCart();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: ''
  });
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty">
          <span className="checkout-empty-icon" aria-hidden="true">🛒</span>
          <h1>Your basket is waiting</h1>
          <p>Add some fresh finds before heading to checkout.</p>
          <button onClick={() => navigate('/')}>Continue shopping</button>
        </div>
      </div>
    );
  }

  const handleAddressChange = (event) => {
    const { name, value } = event.target;
    setShippingAddress((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateOrder = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await createOrder(items, shippingAddress);
      const paymentData = await createPaymentIntent(totalAmount, data.orderId);
      setOrder({
        ...data,
        clientSecret: paymentData.clientSecret
      });
    } catch (err) {
      alert('Error creating order: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <div className="checkout-shell">
        {order && (
          <button className="checkout-back" onClick={() => setOrder(null)}>
            ← Back to delivery
          </button>
        )}
        <div className="checkout-heading">
          <div>
            <span className="checkout-eyebrow">{order ? 'Almost there' : 'Fresh from the farm'}</span>
            <h1>{order ? 'Payment' : 'Checkout'}</h1>
            <p>{order ? 'Your order is ready. Complete payment securely to place it.' : 'Just a few details and these good things will be on their way.'}</p>
          </div>
          <div className="checkout-steps" aria-label="Checkout progress">
            <span className={`checkout-step ${order ? 'complete' : 'active'}`}><b>{order ? '✓' : '1'}</b> Delivery</span>
            <i />
            <span className={`checkout-step ${order ? 'active' : ''}`}><b>2</b> Payment</span>
          </div>
        </div>
        <div className="checkout-layout">
          {order ? (
            <section className="checkout-panel payment-panel">
              <div className="panel-heading">
                <span className="panel-icon">02</span>
                <div><h2>Payment details</h2><p>All transactions are encrypted and secure.</p></div>
              </div>
              <Elements stripe={stripePromise} options={{ clientSecret: order.clientSecret }}>
                <CheckoutForm order={order} />
              </Elements>
            </section>
          ) : (
            <form className="checkout-panel checkout-form" onSubmit={handleCreateOrder}>
              <div className="panel-heading">
                <span className="panel-icon">01</span>
                <div><h2>Delivery details</h2><p>Where should we bring your order?</p></div>
              </div>
              <div className="address-grid">
                <label className="checkout-field field-wide">
                  <span>Street address</span>
                  <input type="text" placeholder="e.g. 12 Market Street" name="street" value={shippingAddress.street} onChange={handleAddressChange} required autoComplete="street-address" />
                </label>
                <label className="checkout-field">
                  <span>City</span>
                  <input type="text" placeholder="Your city" name="city" value={shippingAddress.city} onChange={handleAddressChange} required autoComplete="address-level2" />
                </label>
                <label className="checkout-field">
                  <span>State / region</span>
                  <input type="text" placeholder="Your region" name="state" value={shippingAddress.state} onChange={handleAddressChange} required autoComplete="address-level1" />
                </label>
                <label className="checkout-field">
                  <span>Postal code</span>
                  <input type="text" placeholder="Postal code" name="zipCode" value={shippingAddress.zipCode} onChange={handleAddressChange} required autoComplete="postal-code" />
                </label>
                <label className="checkout-field">
                  <span>Country</span>
                  <input type="text" placeholder="Your country" name="country" value={shippingAddress.country} onChange={handleAddressChange} required autoComplete="country-name" />
                </label>
                <label className="checkout-field field-wide">
                  <span>Phone number</span>
                  <input type="tel" placeholder="For delivery updates" name="phone" value={shippingAddress.phone} onChange={handleAddressChange} required autoComplete="tel" />
                </label>
              </div>
              <div className="delivery-note">
                <span aria-hidden="true">🌿</span>
                <p><strong>Good food, thoughtfully delivered.</strong><br />We’ll use your phone number only if the driver needs help finding you.</p>
              </div>
              <button type="submit" className="proceed-btn" disabled={loading}>
                {loading ? 'Preparing your order...' : <>Continue to payment <span aria-hidden="true">→</span></>}
              </button>
            </form>
          )}
          <OrderSummary items={items} totalAmount={totalAmount} />
        </div>
      </div>
    </div>
  );
};

export default Checkout;
