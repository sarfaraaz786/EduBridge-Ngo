// server.js - Entry point of the backend server
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const contactRoutes = require('./routes/contactRoutes');

const app = express();

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}))            // allow requests from the React frontend
app.use(express.json());      // parse incoming JSON request bodies

// Routes
app.use('/api/contact', contactRoutes);

// Simple health-check route
app.get('/', (req, res) => {
  res.send('EduBridge NGO API is running...');
});

// Connect to MongoDB, then start the server
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/edubridge';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully');
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection error:', err));
