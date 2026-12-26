const User = require('../models/User');

const requireAdmin = async (req, res, next) => {
  try {
    // auth middleware should have set req.userId
    if (!req.userId) return res.status(401).json({ error: 'Unauthorized' });

    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });
    if (user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });

    req.user = user;
    next();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = requireAdmin;
