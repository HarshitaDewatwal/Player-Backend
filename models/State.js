const mongoose = require('mongoose');

const CitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  // optionally mark trial center boolean per city
  isTrialCenter: { type: Boolean, default: false }
});

const StateSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  cities: [CitySchema]
});

module.exports = mongoose.model('State', StateSchema);
