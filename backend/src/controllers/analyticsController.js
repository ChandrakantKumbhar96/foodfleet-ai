const Restaurant = require("../models/Restaurant");
const { platformAnalytics, restaurantAnalytics } = require("../services/analyticsService");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const adminAnalytics = asyncHandler(async (_req, res) => {
  res.json(await platformAnalytics());
});

const ownerAnalytics = asyncHandler(async (req, res) => {
  let restaurantId = req.params.restaurantId;

  if (!restaurantId && req.user.role === "restaurant_owner") {
    const restaurant = await Restaurant.findOne({ owner: req.user._id });
    restaurantId = restaurant?._id;
  }

  if (!restaurantId) throw new ApiError(404, "Restaurant not found for analytics");
  res.json(await restaurantAnalytics(restaurantId));
});

module.exports = { adminAnalytics, ownerAnalytics };
