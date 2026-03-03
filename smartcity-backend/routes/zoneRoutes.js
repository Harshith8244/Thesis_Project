const express = require("express");
const router = express.Router();

const {
  getZones,
  getZoneById,
  createZone,
  updateZone,
  deleteZone
} = require("../controllers/zoneController");

router.route("/")
  .get(getZones)
  .post(createZone);

router.route("/:id")
  .get(getZoneById)
  .put(updateZone)
  .delete(deleteZone);

module.exports = router;