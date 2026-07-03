const Review = require("../models/Review");
const Order = require("../models/Order");
const { callAi } = require("../services/aiClient");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const createReview = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.body.order).populate("restaurant");
  if (!order) throw new ApiError(404, "Order not found");
  if (String(order.customer) !== String(req.user._id)) throw new ApiError(403, "You can review only your order");

  const analysis = await callAi(
    "/nlp/analyze-review",
    { text: req.body.comment },
    { sentiment: "neutral", aspect: "food", confidence: 0.5 }
  );

  const review = await Review.create({
    customer: req.user._id,
    restaurant: order.restaurant._id,
    menuItem: req.body.menuItem,
    order: order._id,
    rating: req.body.rating,
    comment: req.body.comment,
    sentiment: analysis.sentiment,
    aspect: analysis.aspect
  });

  res.status(201).json({ review, analysis });
});

const listReviews = asyncHandler(async (req, res) => {
  const query = {};
  if (req.query.restaurantId) query.restaurant = req.query.restaurantId;
  const reviews = await Review.find(query)
    .populate("customer", "name")
    .populate("restaurant", "name")
    .sort({ createdAt: -1 })
    .limit(100);
  res.json({ reviews });
});

module.exports = { createReview, listReviews };
