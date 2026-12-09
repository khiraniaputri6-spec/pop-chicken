// pop-chicken/backend/routes/productRoutes.js
const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProduct,
  createProduct,
} = require('../controllers/productController');

router.route('/').get(getProducts).post(createProduct);
router.route('/:slug').get(getProduct);

module.exports = router;
