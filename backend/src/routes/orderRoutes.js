const router = require('express').Router();
const { createOrder, getOrderById, getUserOrders } = require('../controllers/orderController');
const auth = require('../middleware/auth');

router.post('/', auth, createOrder);
router.get('/:id', auth, getOrderById);
router.get('/', auth, getUserOrders);

module.exports = router;
