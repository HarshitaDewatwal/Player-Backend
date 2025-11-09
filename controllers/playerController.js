const Joi = require('joi');
const Player = require('../models/Player');
const State = require('../models/State');

// Allowed roles (you can expand)
const ALLOWED_ROLES = ['Batsman','Bowler','Allrounder','Wicketkeeper','Goalkeeper','Defender','Midfielder','Striker','Select']; // 'Select' included to match UI

// Validation schema
const playerSchema = Joi.object({
  fullName: Joi.string().min(2).max(100).required(),
  mobile: Joi.string().pattern(/^[0-9]{7,15}$/).required(),
  email: Joi.string().email().allow('', null),
  dob: Joi.date().less('now').required(),
  address: Joi.string().allow('', null),
  pincode: Joi.string().pattern(/^[0-9]{4,10}$/).allow('', null),
  playerRole: Joi.string().valid(...ALLOWED_ROLES).required(),
  state: Joi.string().required(),
  city: Joi.string().required(),
  passedTrial: Joi.boolean().optional(),
  // To enforce individual-only registrations we simply do not accept group fields.
});

exports.registerPlayer = async (req, res) => {
  try {
    // validate payload
    const { error, value } = playerSchema.validate(req.body, { convert: true, abortEarly: false });
    if (error) {
      return res.status(400).json({ message: 'Validation failed', details: error.details.map(d => d.message) });
    }

    const { fullName, mobile, email, dob, address, pincode, playerRole, state, city, passedTrial } = value;

    // ensure state & city exist
    const st = await State.findOne({ name: state }).lean();
    if (!st) return res.status(400).json({ message: 'Invalid state' });

    const cityObj = st.cities.find(c => c.name.toLowerCase() === city.toLowerCase());
    if (!cityObj) return res.status(400).json({ message: 'Invalid city for selected state' });

    // If player passedTrial is true, ensure city is a trial center (per your requirement)
    if (passedTrial === true && !cityObj.isTrialCenter) {
      return res.status(400).json({ message: 'City is not a trial center. PassedTrial players must select a trial city.' });
    }

    // If player did not pass trial, we allow any city (business rule can be adjusted)
    // Prevent group registrations: check there aren't group fields (we don't accept them)
    if (req.body.groupMembers) {
      return res.status(400).json({ message: 'Group registrations are not allowed. Only individual players may register.' });
    }

    // Unique mobile check
    const exists = await Player.findOne({ mobile });
    if (exists) {
      return res.status(409).json({ message: 'A player with this mobile already exists.' });
    }

    // create player
    const player = new Player({
      fullName, mobile, email, dob, address, pincode, playerRole, state: st.name, city: cityObj.name, passedTrial: !!passedTrial
    });

    await player.save();
    return res.status(201).json({ message: 'Player registered successfully', playerId: player._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// optional: get players (for admin)
exports.listPlayers = async (req, res) => {
  try {
    const players = await Player.find({}, '-__v').lean();
    res.json(players);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
