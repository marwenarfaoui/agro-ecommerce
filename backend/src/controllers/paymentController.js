const { createPaymentIntent } = require('../services/stripeService');
const { sendOrderConfirmation } = require('../services/emailService');
const Order = require('../models/Order');
const User = require('../models/User');

const createPaymentIntentRoute = async (req, res) => {
  try {
    const { amount, orderId } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    const { clientSecret, paymentIntentId } = await createPaymentIntent(amount, 'eur', {
      userId: req.userId,
      orderId: orderId || 'unknown'
    });

    if (orderId) {
      await Order.findByIdAndUpdate(orderId, { stripePaymentIntentId: paymentIntentId });
    }

    res.json({ clientSecret, paymentIntentId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const confirmPayment = async (req, res) => {
  try {
    const { orderId, paymentIntentId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ error: 'Order not found' });

    order.paymentStatus = 'paid';
    order.status = 'confirmed';
    await order.save();

    const user = await User.findById(order.userId);
    if (user) {
      await sendOrderConfirmation(user.email, orderId, order.items, order.totalAmount);
    }

    res.json({ message: 'Payment confirmed', order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createPaymentIntentRoute, confirmPayment };
