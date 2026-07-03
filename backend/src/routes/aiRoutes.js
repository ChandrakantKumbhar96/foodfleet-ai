const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const {
  recommendations,
  chatbotSearch,
  forecastDemand,
  analyzeReview,
  predictEta,
  inventoryAlerts
} = require("../controllers/aiController");

const router = express.Router();

router.post("/recommendations/:customerId", protect, authorize("customer", "admin"), recommendations);
router.post("/chatbot-search", protect, authorize("customer", "admin"), chatbotSearch);
router.post("/forecast/demand", protect, authorize("restaurant_owner", "admin"), forecastDemand);
router.post("/nlp/analyze-review", protect, analyzeReview);
router.post("/eta/predict", protect, predictEta);
router.get("/inventory/alerts/:restaurantId", protect, authorize("restaurant_owner", "admin"), inventoryAlerts);

module.exports = router;
