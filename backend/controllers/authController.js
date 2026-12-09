// backend/controllers/authController.js
const bcrypt = require('bcrypt');
const User = require('../models/User');

// @desc    Register new user (customer by default)
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ message: 'Email already in use' });
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);
    const user = await User.create({ name, email: email.toLowerCase(), passwordHash, role: role || 'customer' });
    // Set session
    req.session.userId = user._id;
    req.session.role = user.role;
    res.status(201).json({ message: 'Registered', user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
};

// @desc    Login existing user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });
    // set session
    req.session.userId = user._id;
    req.session.role = user.role;
    res.json({ message: 'Logged in', user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
};

// @desc    Logout current session
// @route   POST /api/auth/logout
// @access  Private
exports.logout = (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ message: 'Logout failed' });
    res.clearCookie('sid'); // default cookie name set in server.js
    res.json({ message: 'Logged out' });
  });
};

// @desc    Get current user info
// @route   GET /api/auth/me
// @access  Private
exports.me = async (req, res, next) => {
  try {
    if (!req.session.userId) return res.status(401).json({ message: 'Not authenticated' });
    const user = await User.findById(req.session.userId).select('-passwordHash');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (err) {
    next(err);
  }
};
