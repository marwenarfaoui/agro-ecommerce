const router = require('express').Router();
const { createPaymentIntentRoute, confirmPayment } = require('../controllers/paymentController');
const auth = require('../middleware/auth');

router.post('/create-payment-intent', auth, createPaymentIntentRoute);
router.post('/confirm', auth, confirmPayment);

module.exports = router;
