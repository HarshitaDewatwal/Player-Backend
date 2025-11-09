const express = require('express');
const router = express.Router();
const playerController = require('../controllers/playerController');

router.post('/players', playerController.registerPlayer);
router.get('/players', playerController.listPlayers); // optional admin listing

module.exports = router;
