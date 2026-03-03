const mongoose = require("mongoose");

const zoneSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    trafficLevel: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Low"
    },
    aqi: {
      type: Number,
      default: 0
    },
    energyUsage: {
      type: Number,
      default: 0
    },
    waterLevel: {
      type: Number,
      default: 0
    },
    status: {
      type: String,
      enum: ["normal", "warning", "critical"],
      default: "normal"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Zone", zoneSchema);