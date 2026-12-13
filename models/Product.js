const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['seed', 'fertilizer', 'pesticide'], required: true },
  imageUrl: { type: String, default: '' }, // <--- MAKE SURE THIS IS HERE
  variants: [{
    size: String,
    price: Number,
    stock: Number
  }],
  supplier: String,
  isCreditEligible: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);