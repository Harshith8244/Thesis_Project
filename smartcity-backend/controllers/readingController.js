const Reading = require("../models/Reading");
const Sensor = require("../models/Sensor");
const Alert = require("../models/Alert");

/**
 * @desc    Create reading + auto alert
 * @route   POST /api/readings
 */
exports.createReading = async (req, res) => {
  try {
    const { sensor, value } = req.body;

    if (!sensor || value === undefined) {
      return res.status(400).json({
        message: "Sensor and value are required.",
      });
    }

    const sensorData = await Sensor.findById(sensor).populate("zone");

    if (!sensorData) {
      return res.status(404).json({ message: "Sensor not found." });
    }

    // 1️⃣ Save reading
    const reading = await Reading.create({ sensor, value });

    // 2️⃣ Threshold check
    if (value < sensorData.minThreshold || value > sensorData.maxThreshold) {
      await Alert.create({
        zone: sensorData.zone._id,
        sensor: sensorData._id,
        eventType: `${sensorData.type} Threshold Breach`,
        severity: value > sensorData.maxThreshold + 20 ? "critical" : "warning",
        message: `Value ${value} exceeded allowed range (${sensorData.minThreshold} - ${sensorData.maxThreshold})`,
      });
    }

    res.status(201).json(reading);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
