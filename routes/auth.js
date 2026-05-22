// routes/auth.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Signup
router.post('/signup', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.json({ success: false, message: 'All fields are required' });
  }

  if (password.length < 4) {
    return res.json({ success: false, message: 'Password must be at least 4 characters' });
  }

  try {
    // Check if username already exists
    const existingUser = await User.findOne({ username: username });
    if (existingUser) {
      return res.json({ success: false, message: 'Username already taken' });
    }

    // Save new user (plain password - beginner friendly)
    const newUser = new User({ username, password });
    await newUser.save();

    return res.json({ success: true, message: 'Account created successfully' });
  } catch (error) {
    return res.json({ success: false, message: 'Server error: ' + error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.json({ success: false, message: 'All fields are required' });
  }

  try {
    const user = await User.findOne({ username: username });

    if (!user) {
      return res.json({ success: false, message: 'Username not found' });
    }

    // Simple password check
    if (user.password === password) {
      req.session.user = { username: user.username, id: user._id };
      return res.json({ success: true, message: 'Login successful' });
    } else {
      return res.json({ success: false, message: 'Incorrect password' });
    }
  } catch (error) {
    return res.json({ success: false, message: 'Server error: ' + error.message });
  }
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/pages/login.html');
});

// Check session
router.get('/check-session', (req, res) => {
  if (req.session.user) {
    res.json({ loggedIn: true, username: req.session.user.username });
  } else {
    res.json({ loggedIn: false });
  }
});

module.exports = router;