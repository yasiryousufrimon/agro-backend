const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Create product (for your admin use)
router.post('/', async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
});

// Get product list (for frontend to use)
router.get('/', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});
module.exports = router;