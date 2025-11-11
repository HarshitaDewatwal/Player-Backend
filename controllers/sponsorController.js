// controllers/sponsorController.js
const Sponsor = require('../models/sponsor');

exports.createSponsor = async (req, res) => {
  try {
    const body = req.body;

    // minimal validation
    if (!body.companyName || !body.contactPerson || !body.email || !body.phone) {
      return res.status(400).json({ success: false, message: 'companyName, contactPerson, email and phone are required' });
    }

    const sponsor = new Sponsor({
      companyName: body.companyName,
      contactPerson: body.contactPerson,
      email: body.email,
      website: body.website,
      phone: body.phone,
      interestedTier: body.interestedTier,
      budgetRange: body.budgetRange,
      proposedAmountINR: body.proposedAmountINR,
      message: body.message
    });

    await sponsor.save();
    res.status(201).json({ success: true, sponsor });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
