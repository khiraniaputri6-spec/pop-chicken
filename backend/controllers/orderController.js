// backend/controllers/orderController.js
const Order = require('../models/Order');
const Product = require('../models/Product');
const crypto = require('crypto');

// Helper to generate a unique order number (e.g., POC202311300001)
function generateOrderNumber() {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, ''); // YYYYMMDD
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase(); // 6 chars
  return `POC${datePart}${randomPart}`;
}

// @desc    Create a new order (checkout)
// @route   POST /api/orders
// @access  Public (in real app, protect with auth)
exports.createOrder = async (req, res, next) => {
  try {
    const {
      buyerName,
      phone,
      address,
      notes,
      pickupMethod,
      paymentMethod,
      cartItems, // [{ productId, quantity }]
    } = req.body;

    if (!buyerName || !phone || !address || !pickupMethod || !paymentMethod || !Array.isArray(cartItems)) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Build order items with product data from DB
    const items = [];
    let subtotal = 0;

    for (const ci of cartItems) {
      const product = await Product.findById(ci.productId);
      if (!product) {
        return res.status(404).json({ message: `Product ${ci.productId} not found` });
      }
      const itemTotal = product.price * ci.quantity;
      subtotal += itemTotal;
      items.push({
        productId: product._id.toString(),
        name: product.name,
        price: product.price,
        quantity: ci.quantity,
      });
    }

    // For now, total == subtotal (no tax/shipping)
    const total = subtotal;

    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      buyerName,
      phone,
      address,
      notes,
      pickupMethod,
      paymentMethod,
      items,
      subtotal,
      total,
    });

    res.status(201).json({
      message: 'Order created',
      orderId: order._id,
      orderNumber: order.orderNumber,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get order by orderNumber (optional, for confirmation page)
// @route   GET /api/orders/:orderNumber
// @access  Public
exports.getOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ orderNumber: req.params.orderNumber });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    next(err);
  }
};
