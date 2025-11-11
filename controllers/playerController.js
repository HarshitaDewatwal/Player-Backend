// controllers/playerController.js
const Player = require('../models/Player');
const { body, validationResult } = require('express-validator');
const fs = require('fs');
const path = require('path');

// validation function used inside controller
const validateInput = async (data) => {
  // minimal server-side checks (you can expand)
  if (!data.fullName) return 'Full name required';
  if (!data.mobileNumber) return 'Mobile number required';
  if (!/^\d{10}$/.test(data.mobileNumber)) return 'Mobile number must be 10 digits';
  if (!data.email) return 'Email required';
  if (!data.dob) return 'DOB required';
  if (!data.primaryRole) return 'Primary playing role required';
  if (!data.battingStyle) return 'Batting style required';
  if (!data.state) return 'State required';
  if (!data.city) return 'City required';
  if (!data.preferredTrialCity) return 'Preferred trial city required';
  return null;
};

exports.createPlayer = async (req, res) => {
  try {
    const payload = req.body;

    // files
    const profileFile = req.files && req.files.profilePhoto && req.files.profilePhoto[0];
    const aadharFile = req.files && req.files.aadharCopy && req.files.aadharCopy[0];

    // Validate data
    const err = await validateInput(payload);
    if (err) {
      // delete uploaded files if present (cleanup)
      if (profileFile) fs.unlinkSync(profileFile.path);
      if (aadharFile) fs.unlinkSync(aadharFile.path);
      return res.status(400).json({ success: false, message: err });
    }

    // enforce individuals only: mobile unique check
    const existing = await Player.findOne({ mobileNumber: payload.mobileNumber });
    if (existing) {
      if (profileFile) fs.unlinkSync(profileFile.path);
      if (aadharFile) fs.unlinkSync(aadharFile.path);
      return res.status(409).json({ success: false, message: 'A player with this mobile number already exists' });
    }

    // parse DOB (expected yyyy-mm-dd or dd-mm-yyyy)
    let dob = new Date(payload.dob);
    if (isNaN(dob.getTime())) {
      // try dd-mm-yyyy
      const parts = (payload.dob || '').split('-');
      if (parts.length === 3) {
        const [d, m, y] = parts;
        dob = new Date(`${y}-${m}-${d}`);
      }
    }

    const playerData = {
      fullName: payload.fullName,
      mobileNumber: payload.mobileNumber,
      email: payload.email,
      dob,
      primaryRole: payload.primaryRole,
      battingStyle: payload.battingStyle,
      bowlingStyle: payload.bowlingStyle || '',
      state: payload.state,
      city: payload.city,
      preferredTrialCity: payload.preferredTrialCity,
      registrationFee: 749
    };

    if (profileFile) playerData.profilePhotoPath = `/uploads/${path.basename(profileFile.path)}`;
    if (aadharFile) playerData.aadharCopyPath = `/uploads/${path.basename(aadharFile.path)}`;

    const player = new Player(playerData);
    await player.save();

    res.status(201).json({ success: true, player });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, message: 'Server error', error: e.message });
  }
};

exports.getPlayer = async (req, res) => {
  try {
    const player = await Player.findById(req.params.id).lean();
    if (!player) return res.status(404).json({ success: false, message: 'Player not found' });
    res.json({ success: true, player });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.setPassed = async (req, res) => {
  try {
    const id = req.params.id;
    const player = await Player.findById(id);
    if (!player) return res.status(404).json({ success: false, message: 'Player not found' });

    // Toggle or set passed status based on body
    const passed = req.body.passed === true || req.body.passed === 'true';
    player.passedTrials = !!passed;
    await player.save();

    res.json({ success: true, player });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
