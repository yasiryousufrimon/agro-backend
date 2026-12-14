const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Product = require('../models/Product');
const { upload } = require('../config/cloudinary');

const JWT_SECRET = 'your_super_secret_key_123';

const verifyAdmin = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(401).json({ message: 'Access Denied' });
  try {
    const verified = jwt.verify(token.replace('Bearer ', ''), JWT_SECRET);
    if (verified.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });
    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ message: 'Invalid Token' });
  }
};

router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// IMPORTANT: upload.single('image') MUST be before the async function
router.post('/', verifyAdmin, upload.single('image'), async (req, res) => {
  try {
    console.log("Body received:", req.body); // This will help us debug

    // req.file contains the Cloudinary URL
    const imageUrl = req.file ? req.file.path : '';

    const productData = {
      name: req.body.name,
      category: req.body.category,
      description: req.body.description,
      descriptionBn: req.body.descriptionBn,
      supplier: req.body.supplier,
      isCreditEligible: req.body.isCreditEligible === 'true',
      imageUrl: imageUrl,
      // Since FormData sends nested arrays as JSON strings, we parse them
      variants: JSON.parse(req.body.variants)
    };

    const product = new Product(productData);
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    console.error("Error:", error); // Log the error
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', verifyAdmin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;