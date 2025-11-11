// models/Player.js
const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  mobileNumber: { type: String, required: true, unique: true }, // store as string
  email: { type: String, required: true, lowercase: true },
  dob: { type: Date, required: true },
  primaryRole: { type: String, required: true }, // e.g. Batter, Bowler, Allrounder
  battingStyle: { type: String, required: true },
  bowlingStyle: { type: String },
  state: { type: String, required: true },
  city: { type: String, required: true },
  preferredTrialCity: { type: String, required: true },
  profilePhotoPath: { type: String }, // local path to uploaded file
  aadharCopyPath: { type: String },   // local path to uploaded file
  registrationFee: { type: Number, default: 749 },
  passedTrials: { type: Boolean, default: false },  // admin toggled
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Player', playerSchema);
