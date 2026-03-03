const Sensor = require("../models/Sensor");
const Zone = require("../models/Zone");

// GET all sensors
const getSensors = async (req, res) => {
  try {
    const sensors = await Sensor.find()
      .populate("zone", "name status")
      .sort({ createdAt: -1 });

    res.json(sensors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single sensor
const getSensorById = async (req, res) => {
  try {
    const sensor = await Sensor.findById(req.params.id)
      .populate("zone", "name status");

    if (!sensor) {
      return res.status(404).json({ message: "Sensor not found" });
    }

    res.json(sensor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE sensor
const createSensor = async (req, res) => {
  try {
    const zoneExists = await Zone.findById(req.body.zone);

    if (!zoneExists) {
      return res.status(400).json({ message: "Invalid zone ID" });
    }

    const sensor = new Sensor(req.body);
    const savedSensor = await sensor.save();

    res.status(201).json(savedSensor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE sensor
const updateSensor = async (req, res) => {
  try {
    const updatedSensor = await Sensor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("zone", "name status");

    if (!updatedSensor) {
      return res.status(404).json({ message: "Sensor not found" });
    }

    res.json(updatedSensor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE sensor
const deleteSensor = async (req, res) => {
  try {
    const sensor = await Sensor.findById(req.params.id);

    if (!sensor) {
      return res.status(404).json({ message: "Sensor not found" });
    }

    await sensor.deleteOne();
    res.json({ message: "Sensor removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getSensors,
  getSensorById,
  createSensor,
  updateSensor,
  deleteSensor
};