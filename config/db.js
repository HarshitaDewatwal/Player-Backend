// config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/registration_db';
  await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
};

module.exports = connectDB;
