const Zone = require("../models/Zone");
const Sensor = require("../models/Sensor");
const Alert = require("../models/Alert");
const Reading = require("../models/Reading");

/**
 * @desc    Get dashboard analytics
 * @route   GET /api/dashboard
 */
exports.getDashboardData = async (req, res) => {
  try {
    // =============================
    // 1️⃣ Basic Counts
    // =============================
    const totalZones = await Zone.countDocuments();
    const totalSensors = await Sensor.countDocuments();
    const totalReadings = await Reading.countDocuments();
    const activeAlerts = await Alert.countDocuments({ status: "Active" });

    // =============================
    // 2️⃣ Alerts grouped by severity
    // =============================
    const alertsBySeverity = await Alert.aggregate([
      {
        $group: {
          _id: "$severity",
          count: { $sum: 1 },
        },
      },
    ]);

    // =============================
    // 3️⃣ Sensors per zone (with zone name)
    // =============================
    const sensorsPerZone = await Sensor.aggregate([
      {
        $group: {
          _id: "$zone",
          count: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: "zones",
          localField: "_id",
          foreignField: "_id",
          as: "zoneInfo",
        },
      },
      { $unwind: "$zoneInfo" },
      {
        $project: {
          zoneId: "$_id",
          zoneName: "$zoneInfo.name",
          sensorCount: "$count",
          _id: 0,
        },
      },
    ]);

    // =============================
    // 4️⃣ Zone Health Intelligence
    // =============================
    const zoneHealthAggregation = await Alert.aggregate([
      {
        $match: { status: "Active" },
      },
      {
        $group: {
          _id: "$zone",
          highestSeverity: {
            $max: {
              $switch: {
                branches: [
                  { case: { $eq: ["$severity", "Critical"] }, then: 3 },
                  { case: { $eq: ["$severity", "High"] }, then: 2 },
                  { case: { $eq: ["$severity", "Medium"] }, then: 1 },
                ],
                default: 0,
              },
            },
          },
        },
      },
    ]);

    const zoneHealth = zoneHealthAggregation.map((zone) => {
      let status = "Healthy";

      if (zone.highestSeverity === 3) status = "Critical";
      else if (zone.highestSeverity >= 1) status = "Warning";

      return {
        zoneId: zone._id,
        status,
      };
    });

    // =============================
    // 5️⃣ Final Structured Response
    // =============================
    return res.status(200).json({
      success: true,
      data: {
        totals: {
          totalZones,
          totalSensors,
          totalReadings,
          activeAlerts,
        },
        alertsBySeverity,
        sensorsPerZone,
        zoneHealth,
      },
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};