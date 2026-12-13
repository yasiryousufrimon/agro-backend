const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
  phone: { type: String, default: '017XXXXXXXX' },
  email: { type: String, default: 'support@agromart.com' },
  address: { type: String, default: 'Dhaka, Bangladesh' },
  facebook: { type: String, default: '' },
  whatsapp: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Setting', settingSchema);