const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST: Create a new order
router.post('/', async (req, res) => {
  try {
    const { items, totalAmount, trxId } = req.body;
    
    const newOrder = new Order({
      items,
      totalAmount,
      trxId, // bKash TrxID
      paymentStatus: 'pending'
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET: Fetch all orders (For your admin backend to review payments)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT: Update order status (Admin action)
router.put('/:id/status', async (req, res) => {
  try {
    const { paymentStatus } = req.body;
    
    // Validate status
    if (!['pending', 'paid', 'credit_approved', 'credit_repaid'].includes(paymentStatus)) {
      return res.status(400).json({ message: 'Invalid payment status' });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { paymentStatus },
      { new: true } // Returns the updated document
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;