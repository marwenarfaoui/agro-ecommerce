const router = require('express').Router();
const auth = require('../middleware/auth');
const requireAdmin = require('../middleware/admin');
const {
  adminListProducts,
  adminCreateProduct,
  adminUpdateProduct,
  adminDeleteProduct,
  adminListUsers,
  adminUpdateUser,
} = require('../controllers/adminController');

// All admin routes require auth + admin role
router.use(auth, requireAdmin);

// Products
router.get('/products', adminListProducts);
router.post('/products', adminCreateProduct);
router.put('/products/:id', adminUpdateProduct);
router.delete('/products/:id', adminDeleteProduct);

// Users
router.get('/users', adminListUsers);
router.put('/users/:id', adminUpdateUser);

module.exports = router;
