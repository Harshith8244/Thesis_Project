const Zone = require("../models/Zone");

// @desc    Get all zones
// @route   GET /api/zones
// @access  Public (for now)
const getZones = async (req, res) => {
  try {
    const zones = await Zone.find().sort({ createdAt: -1 });
    res.json(zones);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single zone
// @route   GET /api/zones/:id
const getZoneById = async (req, res) => {
  try {
    const zone = await Zone.findById(req.params.id);

    if (!zone) {
      return res.status(404).json({ message: "Zone not found" });
    }

    res.json(zone);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create zone
// @route   POST /api/zones
const createZone = async (req, res) => {
  try {
    const zone = new Zone(req.body);
    const savedZone = await zone.save();
    res.status(201).json(savedZone);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update zone
// @route   PUT /api/zones/:id
const updateZone = async (req, res) => {
  try {
    const updatedZone = await Zone.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedZone) {
      return res.status(404).json({ message: "Zone not found" });
    }

    res.json(updatedZone);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete zone
// @route   DELETE /api/zones/:id
const deleteZone = async (req, res) => {
  try {
    const zone = await Zone.findById(req.params.id);

    if (!zone) {
      return res.status(404).json({ message: "Zone not found" });
    }

    await zone.deleteOne();
    res.json({ message: "Zone removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getZones,
  getZoneById,
  createZone,
  updateZone,
  deleteZone
};