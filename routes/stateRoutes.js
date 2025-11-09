const express = require('express');
const router = express.Router();
const stateController = require('../controllers/statecontroller');

router.get('/states', stateController.getStates);
router.get('/cities', stateController.getCities);
router.get('/trial-cities', stateController.getTrialCities);

module.exports = router;
