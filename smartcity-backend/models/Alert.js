const mongoose = require("mongoose");

const alertSchema = new mongoose.Schema(
  {
    sensor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sensor",
      required: true
    },
    zone: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Zone",
      required: true
    },

    // WHAT happened
    eventType: {
      type: String,
      required: true
    },

    // HOW serious it is
    severity: {
      type: String,
      enum: ["info", "warning", "critical"],
      required: true
    },

    message: {
      type: String,
      required: true
    },

    isResolved: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Alert", alertSchema);