const Alert = require("../models/Alert");
const Zone = require("../models/Zone");
const Sensor = require("../models/Sensor");

/**
 * @desc    Create new alert
 * @route   POST /api/alerts
 */
exports.createAlert = async (req, res) => {
  try {
    const { zone, sensor, type, message, severity } = req.body;

    // Basic validation
    if (!zone || !sensor || !type || !message) {
      return res.status(400).json({
        message: "Zone, sensor, type and message are required.",
      });
    }

    // Check if zone exists
    const zoneExists = await Zone.findById(zone);
    if (!zoneExists) {
      return res.status(404).json({ message: "Zone not found." });
    }

    // Check if sensor exists
    const sensorExists = await Sensor.findById(sensor);
    if (!sensorExists) {
      return res.status(404).json({ message: "Sensor not found." });
    }

    const alert = await Alert.create({
      zone,
      sensor,
      type,
      message,
      severity,
    });

    const populatedAlert = await Alert.findById(alert._id)
      .populate("zone", "name status")
      .populate("sensor", "name type");

    res.status(201).json(populatedAlert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * @desc    Get all alerts
 * @route   GET /api/alerts
 */
exports.getAllAlerts = async (req, res) => {
  try {
    const alerts = await Alert.find()
      .populate("zone", "name status")
      .populate("sensor", "name type")
      .sort({ createdAt: -1 });

    res.status(200).json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * @desc    Get alerts by zone
 * @route   GET /api/alerts/zone/:zoneId
 */
exports.getAlertsByZone = async (req, res) => {
  try {
    const { zoneId } = req.params;

    const alerts = await Alert.find({ zone: zoneId })
      .populate("zone", "name status")
      .populate("sensor", "name type")
      .sort({ createdAt: -1 });

    res.status(200).json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * @desc    Update alert status (Resolve)
 * @route   PUT /api/alerts/:id
 */
exports.updateAlertStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Active", "Resolved"].includes(status)) {
      return res.status(400).json({
        message: "Status must be either 'Active' or 'Resolved'.",
      });
    }

    const alert = await Alert.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
      .populate("zone", "name status")
      .populate("sensor", "name type");

    if (!alert) {
      return res.status(404).json({ message: "Alert not found." });
    }

    res.status(200).json(alert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};