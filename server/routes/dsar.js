const express = require('express');
const router = express.Router();
const Dsar = require('../models/Dsar');

// Create new DSAR
router.post('/create', async (req, res) => {
  try {
    const newDsar = new Dsar(req.body);
    await newDsar.save();
    res.status(201).json(newDsar);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all DSARs
router.get('/', async (req, res) => {
  try {
    const dsars = await DSAR.find();
    res.json(dsars);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
