const express = require("express");
const router = express.Router();

const {
  getSensors,
  getSensorById,
  createSensor,
  updateSensor,
  deleteSensor
} = require("../controllers/sensorController");

router.route("/")
  .get(getSensors)
  .post(createSensor);

router.route("/:id")
  .get(getSensorById)
  .put(updateSensor)
  .delete(deleteSensor);

module.exports = router;