// controllers/cityController.js
const states = require('../data/cities');

exports.listStates = (req, res) => {
  const mapped = states.map(s => ({ code: s.code, name: s.name }));
  res.json({ success: true, states: mapped });
};

exports.getCities = (req, res) => {
  const state = req.query.state;
  if (!state) return res.status(400).json({ success: false, message: 'state query param required' });

  const s = states.find(st => st.code.toLowerCase() === state.toLowerCase() || st.name.toLowerCase() === state.toLowerCase());
  if (!s) return res.status(404).json({ success: false, message: 'state not found' });

  res.json({ success: true, state: s.name, cities: s.cities });
};

// Trial cities endpoint: returns options; if ?passed=true then may include full list or some extra behaviour
exports.getTrialCities = (req, res) => {
  // Behavior: if passed=true return all trial cities (flattened).
  // If passed not provided, return only a smaller subset (for example purposes we'll return all as default).
  const passed = req.query.passed === 'true';

  // Flattened mapping grouped by state
  const result = states.map(s => ({ state: s.name, cities: s.cities }));

  // Return full mapping. If passed is false, you can filter or limit — here we return all (safe).
  // If you want to only show additional cities when passed=true, change logic here.
  res.json({ success: true, passed: !!passed, trialCitiesByState: result });
};
