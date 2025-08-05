const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const verifyToken = require("../middleware/authMiddleware");
require("dotenv").config(); // Make sure this is called
const logAudit = require('../utils/logAudit');
// Environment variables
const ADMIN_SECRET = process.env.ADMIN_SECRET_KEY;
const ANALYST_SECRET = process.env.ANALYST_SECRET_KEY;
const JWT_SECRET = process.env.JWT_SECRET;

// ========== SIGNUP Route ==========
router.post("/signup", async (req, res) => {
  const { email, password, role, secretKey } = req.body;

  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "User already exists" });

    // Validate secret key for Admin & Analyst
    if (role === "Admin" && secretKey !== ADMIN_SECRET) {
      return res.status(403).json({ msg: "Invalid Admin secret key" });
    }
    if (role === "Analyst" && secretKey !== ANALYST_SECRET) {
      return res.status(403).json({ msg: "Invalid Analyst secret key" });
    }
    // Viewer doesn't need a secretKey

    const hash = await bcrypt.hash(password, 10);
    const newUser = new User({ email, password: hash, role });
    await newUser.save();

    // Optional: Auto-login after signup
    const token = jwt.sign(
      { id: newUser._id, email: newUser.email, role: newUser.role },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(201).json({ msg: "User registered successfully", token, role: newUser.role });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ msg: "Server error during signup" });
  }
});

// ========== LOGIN Route ==========
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ msg: "Invalid password" });

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, role: user.role });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ msg: "Server error during login" });
    
await logAudit(user.email, user.role, 'Auth', 'User logged in');
  }
});

// ========== PROTECTED PROFILE ==========
router.get("/profile", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: "Server error while fetching profile" });
  }
});

module.exports = router;
