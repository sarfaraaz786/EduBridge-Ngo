// routes/contactRoutes.js - API routes for the Contact Us form
const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// POST /api/contact - save a new message from the contact form
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    const newContact = new Contact({ name, email, message });
    await newContact.save();

    res.status(201).json({ success: true, message: 'Message received. Thank you for reaching out!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong. Please try again later.' });
  }
});

// GET /api/contact - fetch all messages (simple admin/debug endpoint)
router.get('/', async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Could not fetch messages.' });
  }
});

module.exports = router;
