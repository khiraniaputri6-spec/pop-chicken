
const Order = require('../models/Order');
const Product = require('../models/Product');
const crypto = require('crypto');

function generateOrderNumber() {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `POC${datePart}${randomPart}`;
}

exports.createOrder = async (req, res, next) => {
  try {
    const {
      buyerName,
      phone,
      address,
      notes,
      pickupMethod,
      paymentMethod,
      cartItems,
    } = req.body;

    if (
      !buyerName ||
      !phone ||
      !address ||
      !pickupMethod ||
      !paymentMethod ||
      !Array.isArray(cartItems) ||
      cartItems.length === 0
    ) {
      return res.status(400).json({
        message: 'Data pesanan belum lengkap'
      });
    }

    const items = [];
    let subtotal = 0;

    for (const ci of cartItems) {
      const productId = String(ci.productId);
      const quantity = Number(ci.quantity);

      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          message: 'Jumlah produk tidak valid'
        });
      }

      // Cari berdasarkan ObjectId jika ID valid,
      // atau berdasarkan ID string jika ID berupa angka.
      let product;

      if (/^[0-9a-fA-F]{24}$/.test(productId)) {
        product = await Product.findById(productId);
      } else {
        product = await Product.findOne({
          $or: [
            { productId: productId },
            { id: productId }
          ]
        });
      }

      if (!product) {
        return res.status(404).json({
          message: `Produk dengan ID ${productId} tidak ditemukan di database`
        });
      }

      const itemTotal = product.price * quantity;
      subtotal += itemTotal;

      items.push({
        productId: product._id.toString(),
        name: product.name,
        price: product.price,
        quantity,
      });
    }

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

exports.getOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      orderNumber: req.params.orderNumber
    });

    if (!order) {
      return res.status(404).json({
        message: 'Order not found'
      });
    }

    res.json(order);

  } catch (err) {
    next(err);
  }
};
const Order = require('../models/Order');
const Product = require('../models/Product');
const crypto = require('crypto');

function generateOrderNumber() {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `POC${datePart}${randomPart}`;
}

exports.createOrder = async (req, res, next) => {
  try {
    const {
      buyerName,
      phone,
      address,
      notes,
      pickupMethod,
      paymentMethod,
      cartItems,
    } = req.body;

    if (
      !buyerName ||
      !phone ||
      !address ||
      !pickupMethod ||
      !paymentMethod ||
      !Array.isArray(cartItems) ||
      cartItems.length === 0
    ) {
      return res.status(400).json({
        message: 'Data pesanan belum lengkap'
      });
    }

    const items = [];
    let subtotal = 0;

    for (const ci of cartItems) {
      const quantity = Number(ci.quantity);

      if (!ci.slug || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          message: 'Data produk atau jumlah tidak valid'
        });
      }

      const product = await Product.findOne({
        slug: ci.slug,
        isActive: true
      });

      if (!product) {
        return res.status(404).json({
          message: `Produk ${ci.slug} tidak ditemukan di database`
        });
      }

      const itemTotal = product.price * quantity;
      subtotal += itemTotal;

      items.push({
        productId: product._id.toString(),
        name: product.name,
        price: product.price,
        quantity,
      });
    }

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
      total: subtotal,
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

exports.getOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      orderNumber: req.params.orderNumber
    });

    if (!order) {
      return res.status(404).json({
        message: 'Order not found'
      });
    }

    res.json(order);

  } catch (err) {
    next(err);
  }
};
