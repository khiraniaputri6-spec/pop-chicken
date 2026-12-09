// backend/models/Category.js
const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String },
    image: { type: String }, // optional icon/image
  },
  { timestamps: true }
);

module.exports = mongoose.model('Category', categorySchema);
