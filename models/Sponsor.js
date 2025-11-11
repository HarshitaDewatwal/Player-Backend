// models/Sponsor.js
const mongoose = require('mongoose');

const sponsorSchema = new mongoose.Schema({
  companyName: { type: String, required: true, trim: true },
  contactPerson: { type: String, required: true },
  email: { type: String, required: true, lowercase: true },
  website: { type: String },
  phone: { type: String, required: true },
  interestedTier: { type: String },
  budgetRange: { type: String },
  proposedAmountINR: { type: Number },
  message: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('sponsor', sponsorSchema);
