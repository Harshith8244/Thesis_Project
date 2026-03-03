const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const Zone = require("./models/Zone");
const Sensor = require("./models/Sensor");
const User = require("./models/User");

dotenv.config();
connectDB();

const seedData = async () => {
  try {
    await Zone.deleteMany();
    await Sensor.deleteMany();
    await User.deleteMany();

    console.log("Old data cleared");

    // Create Zones
    const zones = await Zone.insertMany([
      {
        name: "Zone A – Downtown",
        trafficLevel: "High",
        aqi: 78,
        energyUsage: 92,
        waterLevel: 61,
        status: "warning",
      },
      {
        name: "Zone B – Northside",
        trafficLevel: "Medium",
        aqi: 42,
        energyUsage: 68,
        waterLevel: 55,
        status: "normal",
      },
      {
        name: "Zone C – Industrial",
        trafficLevel: "Low",
        aqi: 135,
        energyUsage: 87,
        waterLevel: 43,
        status: "critical",
      },
      {
        name: "Zone D – Eastgate",
        trafficLevel: "Medium",
        aqi: 55,
        energyUsage: 74,
        waterLevel: 67,
        status: "normal",
      },
      {
        name: "Zone E – Westpark",
        trafficLevel: "High",
        aqi: 61,
        energyUsage: 83,
        waterLevel: 58,
        status: "warning",
      },
      {
        name: "Zone F – Suburbs",
        trafficLevel: "Low",
        aqi: 35,
        energyUsage: 52,
        waterLevel: 71,
        status: "normal",
      },
    ]);

    console.log("Zones inserted");

    // Create Sensors
    const sensors = [
      {
        sensorId: "SNS-001",
        type: "Traffic",
        zone: zones[0]._id,
        unit: "veh/h",
        minThreshold: 0,
        maxThreshold: 80,
      },
      {
        sensorId: "SNS-002",
        type: "Air Quality",
        zone: zones[2]._id,
        unit: "AQI",
        minThreshold: 0,
        maxThreshold: 150,
      },
      {
        sensorId: "SNS-003",
        type: "Energy",
        zone: zones[1]._id,
        unit: "kWh",
        minThreshold: 0,
        maxThreshold: 1000,
      },
      {
        sensorId: "SNS-004",
        type: "Water",
        zone: zones[3]._id,
        unit: "L/s",
        minThreshold: 0,
        maxThreshold: 500,
      },
      {
        sensorId: "SNS-005",
        type: "Traffic",
        zone: zones[4]._id,
        unit: "veh/h",
        minThreshold: 0,
        maxThreshold: 80,
      },
      {
        sensorId: "SNS-006",
        type: "Air Quality",
        zone: zones[5]._id,
        unit: "AQI",
        minThreshold: 0,
        maxThreshold: 150,
      },
      {
        sensorId: "SNS-007",
        type: "Energy",
        zone: zones[0]._id,
        unit: "kWh",
        minThreshold: 0,
        maxThreshold: 1000,
      },
      {
        sensorId: "SNS-008",
        type: "Water",
        zone: zones[1]._id,
        unit: "L/s",
        minThreshold: 0,
        maxThreshold: 500,
      },
      {
        sensorId: "SNS-009",
        type: "Traffic",
        zone: zones[2]._id,
        unit: "veh/h",
        minThreshold: 0,
        maxThreshold: 80,
      },
    ];
    await Sensor.insertMany(sensors);
    console.log("Sensors inserted");

    // Create Admin User
    await User.create({
      name: "Admin User",
      email: "admin@smartcity.com",
      password: "admin123",
      role: "admin",
    });

    console.log("Admin user created");

    console.log("Database successfully seeded");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();