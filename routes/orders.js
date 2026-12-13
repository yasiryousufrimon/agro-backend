const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Order = require('../models/Order');

const JWT_SECRET = 'your_super_secret_key_123';

// Middleware to verify login token
const verifyToken = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(401).json({ message: 'Access Denied. No token provided.' });

  try {
    const verified = jwt.verify(token.replace('Bearer ', ''), JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ message: 'Invalid Token' });
  }
};

// POST: Create a new order (Protected Route)
router.post('/', verifyToken, async (req, res) => {
  try {
    const { items, totalAmount, trxId } = req.body;
    
    const newOrder = new Order({
      farmer: req.user.id, // Get user ID from the verified token
      items,
      totalAmount,
      trxId,
      paymentStatus: 'pending'
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET: Fetch all orders (Admin) - includes farmer details
router.get('/', async (req, res) => {
  try {
    // .populate('farmer') fetches the User document (name, phone) instead of just the ID
    const orders = await Order.find().populate('farmer', 'name phone');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT: Update order status (Admin action)
router.put('/:id/status', async (req, res) => {
  try {
    const { paymentStatus } = req.body;
    
    if (!['pending', 'paid', 'credit_approved', 'credit_repaid'].includes(paymentStatus)) {
      return res.status(400).json({ message: 'Invalid payment status' });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { paymentStatus },
      { new: true }
    );

    if (!updatedOrder) return res.status(404).json({ message: 'Order not found' });

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;