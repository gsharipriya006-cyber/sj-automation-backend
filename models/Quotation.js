const mongoose = require('mongoose');
module.exports = mongoose.model('Quotation', new mongoose.Schema({
  quoteNumber: { type: String, unique: true },
  customerName: String, customerEmail: String,
  customerPhone: String, customerAddress: String,
  items: [{ name: String, qty: Number, price: Number }],
  discount: { type: Number, default: 0 },
  tax: { type: Number, default: 18 },
  notes: String,
  status: { type: String, enum: ['draft','sent','accepted','rejected'], default: 'draft' }
}, { timestamps: true }));
