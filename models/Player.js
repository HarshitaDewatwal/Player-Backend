const mongoose = require('mongoose');

const PlayerSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  mobile: { type: String, required: true, unique: true },
  email: { type: String },
  dob: { type: Date, required: true },
  address: { type: String },
  pincode: { type: String },
  playerRole: { type: String, required: true },
  state: { type: String, required: true },
  city: { type: String, required: true },
  passedTrial: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Player', PlayerSchema);
