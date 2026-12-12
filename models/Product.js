const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['seed', 'fertilizer', 'pesticide'], required: true },
  variants: [{
    size: String,   // "1 bigha", "2 bigha"
    price: Number,
    stock: Number
  }],
  supplier: String, // traceability is critical
  isCreditEligible: { type: Boolean, default: false }
}, { timestamps: true });
module.exports = mongoose.model('Product', productSchema);