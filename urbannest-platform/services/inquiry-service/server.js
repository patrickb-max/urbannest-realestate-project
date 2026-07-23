require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Inquiry = require('./models/Inquiry');

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas (inquiry_db)'))
  .catch(err => console.error('❌ DB Connection Error:', err));

// Health check route
app.get('/', (req, res) => {
  res.json({ success: true, message: 'Inquiry Service is running smoothly! 🚀' });
});

// 1. POST: SUBMIT A NEW INQUIRY (Lead)
app.post('/api/inquiries', async (req, res) => {
  try {
    const { propertyId, buyerName, buyerEmail, message } = req.body;

    if (!propertyId || !buyerName || !buyerEmail || !message) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields' });
    }

    const inquiry = new Inquiry({ propertyId, buyerName, buyerEmail, message });
    await inquiry.save();

    res.status(201).json({ success: true, data: inquiry });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 2. GET: FETCH ALL INQUIRIES FOR A SPECIFIC PROPERTY
app.get('/api/inquiries/property/:propertyId', async (req, res) => {
  try {
    const inquiries = await Inquiry.find({ propertyId: req.params.propertyId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: inquiries.length, data: inquiries });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

const PORT = process.env.PORT || 4003;
app.listen(PORT, () => console.log(`🚀 Inquiry Service running on port ${PORT}`));
