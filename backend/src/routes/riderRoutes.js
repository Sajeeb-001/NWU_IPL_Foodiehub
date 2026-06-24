const express = require("express");
const {
  getRiderOrders,
  updateRiderStatus,
} = require("../controllers/riderController");

const router = express.Router();

router.get("/", getRiderOrders);
router.patch("/:id/status", updateRiderStatus);

module.exports = router;
