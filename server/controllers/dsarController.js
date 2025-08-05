const DSAR = require("../models/dsarModel");

exports.createDSAR = async (req, res) => {
  try {
    const { requester, type, status, assignedTo } = req.body;
    const newDSAR = new DSAR({ requester, type, status, assignedTo });
    await newDSAR.save();
    res.status(201).json({ message: "DSAR created", dsar: newDSAR });
  } catch (err) {
    res.status(500).json({ message: "Error creating DSAR", error: err.message });
  }
};

exports.getAllDSARs = async (req, res) => {
  try {
    const dsars = await DSAR.find();
    res.status(200).json(dsars);
  } catch (err) {
    res.status(500).json({ message: "Error fetching DSARs", error: err.message });
  }
};
