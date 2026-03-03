const mongoose = require("mongoose");

const sensorSchema = new mongoose.Schema(
  {
    sensorId: {
      type: String,
      required: true,
      unique: true
    },
    type: {
      type: String,
      enum: ["Traffic", "Air Quality", "Energy", "Water"],
      required: true
    },
    zone: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Zone",
      required: true
    },
    unit: {
      type: String,
      required: true
    },

    // ✅ ADD THESE
    minThreshold: {
      type: Number,
      required: true
    },
    maxThreshold: {
      type: Number,
      required: true
    },

    status: {
      type: String,
      enum: ["ok", "warning", "critical"],
      default: "ok"
    },
    lastValue: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Sensor", sensorSchema);