require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { body, validationResult } = require('express-validator');
const Property = require('./models/Property');

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB Atlas
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/props_db';
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas (props_db)'))
  .catch(err => console.error('❌ DB Connection Error:', err));

// 1. HEALTH CHECK ROUTE (Fixes "Cannot GET /")
app.get('/', (req, res) => {
  res.json({ success: true, message: 'User Property health Service is running smoothly! 🚀' });
});

// GET /api/properties
app.get('/api/properties', async (req, res) => {
  try {
    const properties = await Property.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: properties.length, data: properties });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/properties
app.post('/api/properties',
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('price').isNumeric().withMessage('Price must be a number'),
    body('location').notEmpty().withMessage('Location is required')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const property = new Property(req.body);
      await property.save();
      res.status(201).json({ success: true, data: property });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
);

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => console.log(`🚀 Property Service running on port ${PORT}`));