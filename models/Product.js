const mongoose = require('mongoose');
module.exports = mongoose.model('Product', new mongoose.Schema({
  name: { type: String, required: true },
  slug: String,
  category: { type: String, required: true },
  shortDescription: String,
  description: String,
  specifications: [{ key: String, value: String }],
  images: [String],
  videoUrl: String,
  price: Number,
  featured: { type: Boolean, default: false }
}, { timestamps: true }));
