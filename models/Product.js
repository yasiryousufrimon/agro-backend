const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  nameBn: { type: String, default: '' },          // NEW: Bengali product name
  category: { type: String, enum: ['seed', 'fertilizer', 'pesticide'], required: true },
  description: { type: String, default: '' },
  descriptionBn: { type: String, default: '' },   // Bengali description
  imageUrl: { type: String, default: '' },
  variants: [{ size: String, price: Number, stock: Number }],
  supplier: String,
  isCreditEligible: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);