// routes/playerRoutes.js
const express = require('express');
const router = express.Router();
const playerController = require('../controllers/playerController');
const multer = require('multer');
const path = require('path');

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random()*1e9);
    cb(null, unique + '-' + file.originalname.replace(/\s+/g,'_'));
  }
});
const upload = multer({ storage });

// create player (multipart form-data)
router.post('/players', upload.fields([{ name: 'profilePhoto', maxCount: 1 }, { name: 'aadharCopy', maxCount: 1 }]), playerController.createPlayer);

// get player
router.get('/players/:id', playerController.getPlayer);

// admin endpoint: mark passed
router.patch('/players/:id/passed', playerController.setPassed);

module.exports = router;
