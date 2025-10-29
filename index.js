require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static('public')); // frontend folder serve karega

const studentRoutes = require('./routes/studentRoutes');
app.use('/students', studentRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log(' Error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log( Server running on port ${PORT}));