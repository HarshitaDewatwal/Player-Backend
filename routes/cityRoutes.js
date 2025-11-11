// routes/cityRoutes.js
const express = require('express');
const router = express.Router();
const cityController = require('../controllers/cityController');

router.get('/states', cityController.listStates);
router.get('/cities', cityController.getCities);
router.get('/trial-cities', cityController.getTrialCities);

module.exports = router;
