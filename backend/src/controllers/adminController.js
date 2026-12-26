const Product = require('../models/Product');
const User = require('../models/User');

// Products
const adminListProducts = async (req, res) => {
  try {
    const products = await Product.find().limit(500);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const adminCreateProduct = async (req, res) => {
  try {
    const { name, category, price, unit, stock, description, imageUrl } = req.body;
    const product = new Product({ name, category, price, unit, stock, description, imageUrl, farmerId: req.userId });
    await product.save();
    res.status(201).json({ message: 'Product created', product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const adminUpdateProduct = async (req, res) => {
  try {
    const data = req.body;
    const product = await Product.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product updated', product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const adminDeleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Users
const adminListUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').limit(500);
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const adminUpdateUser = async (req, res) => {
  try {
    const data = req.body;
    // prevent password updates via this endpoint
    delete data.password;
    const user = await User.findByIdAndUpdate(req.params.id, data, { new: true }).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User updated', user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  adminListProducts,
  adminCreateProduct,
  adminUpdateProduct,
  adminDeleteProduct,
  adminListUsers,
  adminUpdateUser,
};
