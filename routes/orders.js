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

module.exports = router;