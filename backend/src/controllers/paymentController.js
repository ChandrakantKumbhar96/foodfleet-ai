const Order = require("../models/Order");
const { createCheckoutSession } = require("../services/stripeService");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const createSession = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.body.orderId);
  if (!order) throw new ApiError(404, "Order not found");
  if (String(order.customer) !== String(req.user._id)) throw new ApiError(403, "Order does not belong to this user");

  const session = await createCheckoutSession(order);
  order.stripeSessionId = session.id;
  await order.save();

  res.json({ sessionId: session.id, url: session.url, mode: session.mode || "stripe" });
});

module.exports = { createSession };
