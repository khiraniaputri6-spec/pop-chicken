// backend/controllers/adminController.js
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');

// @desc    Get admin dashboard statistics
// @route   GET /api/admin/stats
// @access  Admin
exports.getStats = async (req, res, next) => {
  try {
    const totalSalesAgg = await Order.aggregate([
      { $match: { status: { $ne: 'Canceled' } } },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ]);
    const totalSales = totalSalesAgg[0] ? totalSalesAgg[0].total : 0;
    const orderCount = await Order.countDocuments();
    const userCount = await User.countDocuments();
    const productCount = await Product.countDocuments({ isActive: true });

    // Recent orders (last 5)
    const recentOrders = await Order.find({})
      .sort({ createdAt: -1 })
      .limit(5)
      .select('orderNumber buyerName total status createdAt');

    res.json({ totalSales, orderCount, userCount, productCount, recentOrders });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all orders (admin)
// @route   GET /api/admin/orders
// @access  Admin
exports.getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

// @desc    Update order status (admin)
// @route   PATCH /api/admin/orders/:orderNumber/status
// @access  Admin
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { orderNumber } = req.params;
    const { status } = req.body; // expected one of allowed statuses
    const allowed = ['Pending', 'Diproses', 'Dikirim', 'Selesai', 'Dibatalkan'];
    if (!allowed.includes(status)) return res.status(400).json({ message: 'Invalid status' });
    const order = await Order.findOneAndUpdate({ orderNumber }, { status }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    next(err);
  }
};
