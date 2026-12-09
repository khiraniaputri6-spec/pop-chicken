// pop-chicken/backend/controllers/productController.js
const Product = require('../models/Product');

// @desc    Create a product (admin only)
exports.createProduct = async (req, res, next) => {
  try {
    const { name, description, price, slug, category, imageUrl, stock } = req.body;
    const product = await Product.create({
      name,
      description,
      price,
      slug,
      category,
      imageUrl,
      stock,
      isActive: true,
    });
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

// @desc    Get all products (with optional search / filter)
exports.getProducts = async (req, res, next) => {
  try {
    const { q, cat } = req.query;
    let filter = { isActive: true };
    if (cat) filter.category = cat;
    if (q) {
      const regex = new RegExp(q, 'i');
      filter.$or = [{ name: regex }, { description: regex }];
    }
    const products = await Product.find(filter);
    res.json(products);
  } catch (err) {
    next(err);
  }
};

// @desc    Get single product by slug
exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug, isActive: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

// @desc    Update a product (admin only)
exports.updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateFields = req.body;
    const product = await Product.findByIdAndUpdate(id, updateFields, { new: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

// @desc    Delete (soft) a product (admin only)
exports.deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(id, { isActive: false }, { new: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deactivated' });
  } catch (err) {
    next(err);
  }
};
