// routes/sponsorRoutes.js
const express = require('express');
const router = express.Router();
const sponsorController = require('../controllers/sponsorController');

router.post('/sponsors', sponsorController.createSponsor);

module.exports = router;
