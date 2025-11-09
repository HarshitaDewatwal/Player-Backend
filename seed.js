require('dotenv').config();
const connectDB = require('./config/db');
const State = require('./models/State');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/playerdb';

const statesData = [
  { name: 'Uttar Pradesh', cities: [{ name: 'Lucknow', isTrialCenter: true }, { name: 'Kanpur', isTrialCenter: true }] },
  { name: 'Bihar', cities: [{ name: 'Patna', isTrialCenter: true }, { name: 'Muzaffarpur', isTrialCenter: true }] },
  { name: 'Maharashtra', cities: [{ name: 'Mumbai', isTrialCenter: true }, { name: 'Pune', isTrialCenter: true }, { name: 'Nagpur', isTrialCenter: false }] },
  { name: 'Chhattisgarh', cities: [{ name: 'Raipur', isTrialCenter: true }] },
  { name: 'Rajasthan', cities: [{ name: 'Jaipur', isTrialCenter: true }, { name: 'Udaipur', isTrialCenter: false }, { name: 'Kota', isTrialCenter: false }] },
  { name: 'Gujarat', cities: [{ name: 'Surat', isTrialCenter: false }, { name: 'Ahmedabad', isTrialCenter: false }] },
  { name: 'Haryana', cities: [{ name: 'Noida', isTrialCenter: false }, { name: 'Gurgaon', isTrialCenter: false }, { name: 'Ghaziabad', isTrialCenter: false }] },
  { name: 'Delhi', cities: [{ name: 'Delhi', isTrialCenter: true }] },
  { name: 'Karnataka', cities: [{ name: 'Bengaluru', isTrialCenter: true }] },
  { name: 'Odisha', cities: [{ name: 'Bhubaneswar', isTrialCenter: false }] },
  { name: 'Tamil Nadu', cities: [{ name: 'Chennai', isTrialCenter: true }] },
  { name: 'Andhra Pradesh', cities: [{ name: 'Hyderabad', isTrialCenter: true }] },
  { name: 'West Bengal', cities: [{ name: 'Kolkata', isTrialCenter: true }] },
  { name: 'Punjab', cities: [{ name: 'Chandigarh', isTrialCenter: true }] },
  { name: 'Jammu and Kashmir', cities: [{ name: 'Srinagar', isTrialCenter: false }] },
  { name: 'Himachal Pradesh', cities: [{ name: 'Shimla', isTrialCenter: false }] },
  { name: 'Uttarakhand', cities: [{ name: 'Dehradun', isTrialCenter: false }] }
];

const seed = async () => {
  try {
    await connectDB(MONGO_URI);
    console.log('Seeding states...');
    await State.deleteMany({});
    for (const s of statesData) {
      await new State(s).save();
    }
    console.log('Seeding done');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
