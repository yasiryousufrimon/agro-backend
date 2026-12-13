const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Setting = require('../models/Setting');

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

// GET: Fetch settings (Public)
router.get('/', async (req, res) => {
  try {
    let settings = await Setting.findOne();
    // If no settings exist yet, create default ones
    if (!settings) {
      settings = await Setting.create({});
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT: Update settings (Admin Only)
router.put('/', verifyAdmin, async (req, res) => {
  try {
    const { phone, email, address, facebook, whatsapp } = req.body;
    
    let settings = await Setting.findOne();
    if (!settings) {
      settings = new Setting();
    }

    settings.phone = phone;
    settings.email = email;
    settings.address = address;
    settings.facebook = facebook;
    settings.whatsapp = whatsapp;

    await settings.save();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;