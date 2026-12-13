const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  farmer: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true // Every order must belong to a user
  },
  items: [{ productId: String, variant: String, qty: Number, price: Number }],
  totalAmount: Number,
  paymentStatus: { 
    type: String, 
    enum: ['pending', 'paid', 'credit_approved', 'credit_repaid'], 
    default: 'pending' 
  },
  trxId: String
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);