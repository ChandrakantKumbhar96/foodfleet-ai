const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const { adminAnalytics, ownerAnalytics } = require("../controllers/analyticsController");

const router = express.Router();

router.get("/admin", protect, authorize("admin"), adminAnalytics);
router.get("/restaurant/:restaurantId?", protect, authorize("restaurant_owner", "admin"), ownerAnalytics);

module.exports = router;
