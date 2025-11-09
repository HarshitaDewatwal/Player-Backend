const State = require('../models/State');

// GET /api/states
exports.getStates = async (req, res) => {
  try {
    const states = await State.find({}, { __v: 0 }).lean();
    res.json(states);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/cities?state=StateName or /api/cities?trial=true
exports.getCities = async (req, res) => {
  try {
    const { state, trial } = req.query;
    if (trial === 'true') {
      // Return all cities that are marked as trial centers grouped by state
      const trialStates = await State.find({ 'cities.isTrialCenter': true }).lean();
      const result = trialStates.map(s => ({
        state: s.name,
        cities: s.cities.filter(c => c.isTrialCenter).map(c => c.name)
      }));
      return res.json(result);
    }
    if (!state) return res.status(400).json({ message: 'state query required' });

    const st = await State.findOne({ name: state }).lean();
    if (!st) return res.status(404).json({ message: 'State not found' });

    return res.json({ state: st.name, cities: st.cities.map(c => c.name) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/trial-cities (shortcut)
exports.getTrialCities = async (req, res) => {
  try {
    const trialStates = await State.find({ 'cities.isTrialCenter': true }).lean();
    const result = trialStates.map(s => ({
      state: s.name,
      cities: s.cities.filter(c => c.isTrialCenter).map(c => c.name)
    }));
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
