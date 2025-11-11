import mongoose from "mongoose";

const playerSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  mobileNumber: { type: String, required: true, match: /^[0-9]{10}$/ },
  email: { type: String, required: true, match: /.+\@.+\..+/ },
  dateOfBirth: { type: Date, required: true },
  primaryPlayingRole: { type: String, required: true },
  battingStyle: { type: String, required: true },
  bowlingStyle: { type: String },
  state: { type: String, required: true },
  city: { type: String, required: true },
  preferredTrialsCity: { type: String, required: true },
  profilePhoto: { type: String, required: true }, // file path / URL
  aadharCardCopy: { type: String, required: true }, // file path / URL
  registrationFee: { type: Number, default: 749 },
  termsAccepted: { type: Boolean, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Player", playerSchema);
