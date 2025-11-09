require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const stateRoutes = require('./routes/stateRoutes');
const playerRoutes = require('./routes/playerRoutes');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

connectDB(MONGO_URI);

app.use('/api', stateRoutes);
app.use('/api', playerRoutes);

app.get('/', (req, res) => res.send('Player Registration API is running'));

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
