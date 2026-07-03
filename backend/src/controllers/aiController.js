const Order = require("../models/Order");
const MenuItem = require("../models/MenuItem");
const Review = require("../models/Review");
const { callAi, getAi } = require("../services/aiClient");
const asyncHandler = require("../utils/asyncHandler");

function localRecommendations(menuItems) {
  return menuItems.slice(0, 6).map((item) => ({
    item,
    score: item.rating || 4,
    reason: `Recommended because ${item.cuisine} ${item.spiceLevel} dishes are popular on FoodFleet AI.`
  }));
}

const recommendations = asyncHandler(async (req, res) => {
  const [orders, menuItems] = await Promise.all([
    Order.find({ customer: req.params.customerId }).populate("items.menuItem").lean(),
    MenuItem.find({ active: true }).populate("restaurant", "name area").limit(100).lean()
  ]);

  const payload = {
    customerId: req.params.customerId,
    orderHistory: orders,
    menuItems
  };
  const result = await callAi(`/recommendations/${req.params.customerId}`, payload, {
    recommendations: localRecommendations(menuItems)
  });

  res.json(result);
});

const chatbotSearch = asyncHandler(async (req, res) => {
  const queryText = `${req.body.query || ""}`.toLowerCase();
  const query = { active: true };
  if (queryText.includes("veg")) query.isVeg = true;
  if (queryText.includes("non veg") || queryText.includes("non-veg")) query.isVeg = false;
  if (queryText.includes("spicy")) query.spiceLevel = "spicy";
  const under = queryText.match(/under\s+(\d+)/);
  if (under) query.price = { $lte: Number(under[1]) };

  const items = await MenuItem.find(query).populate("restaurant", "name area").limit(20);
  res.json({ query: req.body.query, items });
});

const forecastDemand = asyncHandler(async (req, res) => {
  const result = await callAi("/forecast/demand", req.body, {
    restaurantId: req.body.restaurantId,
    dish: req.body.dish || "Paneer Tikka",
    predictedDemand: 42,
    confidence: 0.71,
    drivers: ["weekend", "dinner slot", "historical average"]
  });
  res.json(result);
});

const analyzeReview = asyncHandler(async (req, res) => {
  const result = await callAi("/nlp/analyze-review", req.body, {
    sentiment: "neutral",
    aspect: "food",
    confidence: 0.52
  });
  res.json(result);
});

const predictEta = asyncHandler(async (req, res) => {
  const result = await callAi("/eta/predict", req.body, {
    etaMinutes: Math.round((req.body.distanceKm || 4) * 4 + (req.body.preparationTime || 18)),
    model: "backend-heuristic"
  });
  res.json(result);
});

const inventoryAlerts = asyncHandler(async (req, res) => {
  const localAlerts = async () => {
    const reviews = await Review.find({ restaurant: req.params.restaurantId }).limit(5);
    return {
      restaurantId: req.params.restaurantId,
      alerts: [
        {
          type: "high-demand",
          message: "High paneer demand expected tomorrow; increase paneer and onion stock by 20%.",
          confidence: 0.76
        },
        {
          type: reviews.some((review) => review.sentiment === "negative") ? "quality-watch" : "surplus",
          message: "Create a discount offer for low-demand dessert inventory before closing.",
          confidence: 0.63
        }
      ]
    };
  };
  const result = await getAi(`/inventory/alerts/${req.params.restaurantId}`, localAlerts);
  res.json(result);
});

module.exports = { recommendations, chatbotSearch, forecastDemand, analyzeReview, predictEta, inventoryAlerts };
