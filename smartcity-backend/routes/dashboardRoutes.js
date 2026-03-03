const express = require("express");
const router = express.Router();
const dashboardController = require("../controllers/dashboardController");
const { protect, authorize } = require("../middleware/authMiddleware");

// Admin only access
router.get(
  "/",
  protect,
  authorize("Admin"),
  dashboardController.getDashboardData
);

module.exports = router;