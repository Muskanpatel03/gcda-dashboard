const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const Policy = require('../models/Policy');

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Make sure uploads/ exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// POST route
router.post('/', upload.single('pdf'), async (req, res) => {
  try {
    const { title, description, status } = req.body;
    const pdfPath = req.file ? `uploads/${req.file.filename}` : null;

    const newPolicy = new Policy({
      title,
      description,
      status,
      pdfPath,
    });

    await newPolicy.save();
    res.status(201).json(newPolicy);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Upload failed' });
  }
});

// GET route
router.get('/', async (req, res) => {
  try {
    const policies = await Policy.find();
    res.json(policies);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch' });
  }
});

// DELETE route
router.delete('/:id', async (req, res) => {
  try {
    await Policy.findByIdAndDelete(req.params.id);
    res.json({ message: 'Policy deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete' });
  }
});

module.exports = router;
