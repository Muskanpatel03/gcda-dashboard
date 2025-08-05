const express = require('express');
const router = express.Router();
const User = require('../models/User');
const AuditLog = require('../models/AuditLog'); // ⬅️ Import audit logger

// GET all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ error: 'Server error while fetching users' });
  }
});

// POST: Add user (No password)
router.post('/', async (req, res) => {
  try {
    const { name, email, role } = req.body;

    // Simple validation
    if (!name || !email || !role) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Check for duplicate email
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const newUser = new User({ name, email, role });
    await newUser.save();

    // Log to audit
    await AuditLog.create({
      user: 'admin@gcda.com', // 🔁 Replace with req.user.email if JWT is used
      action: `Created user ${email}`,
      module: 'User'
    });

    res.status(201).json(newUser);
  } catch (err) {
    console.error('Error creating user:', err);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// PUT: Update user
router.put('/:id', async (req, res) => {
  try {
    const { name, email, role } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, role },
      { new: true }
    );

    if (!updatedUser) return res.status(404).json({ error: 'User not found' });

    // Log to audit
    await AuditLog.create({
      user: 'admin@gcda.com',
      action: `Updated user ${updatedUser.email}`,
      module: 'User'
    });

    res.json(updatedUser);
  } catch (err) {
    console.error('Error updating user:', err);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// DELETE user
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) return res.status(404).json({ error: 'User not found' });

    // Log to audit
    await AuditLog.create({
      user: 'admin@gcda.com',
      action: `Deleted user ${user.email}`,
      module: 'User'
    });

    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error('Error deleting user:', err);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

module.exports = router;
