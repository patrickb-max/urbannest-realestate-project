require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// 1. Enable CORS for all incoming origins & handles preflight requests
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.options('*', cors());
app.use(express.json());

// 2. Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas (users_db)'))
  .catch(err => console.error('❌ DB Connection Error:', err));

// 3. Define User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, default: 'buyer' },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// 4. Health Check Route
app.get('/', (req, res) => {
  res.json({ success: true, message: 'User Auth Service is running smoothly! 🚀' });
});

// 5. REGISTER ROUTE
app.post('/api/users/register', async (req, res) => {
  try {
    let { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please fill in all fields' });
    }

    email = email.trim().toLowerCase();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email is already registered' });
    }

    const user = new User({ name, email, password, role });
    await user.save();

    console.log(`👤 User registered successfully: ${email}`);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error('Register Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// 6. LOGIN ROUTE
app.post('/api/users/login', async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    email = email.trim().toLowerCase();

    // Find user in MongoDB
    const user = await User.findOne({ email });

    if (!user) {
      console.log(`❌ Login failed: Email "${email}" not found`);
      return res.status(400).json({ success: false, message: 'Invalid email or password' });
    }

    // Check password match
    if (user.password !== password) {
      console.log(`❌ Login failed: Password mismatch for "${email}"`);
      return res.status(400).json({ success: false, message: 'Invalid email or password' });
    }

    console.log(`✅ Login successful for: ${email}`);

    const token = `mock-jwt-token-${user._id}`;

    res.status(200).json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error('Login Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log(`🚀 User Auth Service running on port ${PORT}`));