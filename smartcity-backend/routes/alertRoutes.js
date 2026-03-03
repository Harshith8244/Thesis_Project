const express = require("express");
const router = express.Router();

const alertController = require("../controllers/alertController");
const { protect, authorize } = require("../middleware/authMiddleware");

// Get all alerts (Admin + Operator)
router.get("/", protect, alertController.getAllAlerts);

// Create alert (Admin only)
router.post("/", protect, authorize("Admin"), alertController.createAlert);

// Get alerts by zone
router.get("/zone/:zoneId", protect, alertController.getAlertsByZone);

// Update alert status
router.put("/:id", protect, alertController.updateAlertStatus);

module.exports = router;