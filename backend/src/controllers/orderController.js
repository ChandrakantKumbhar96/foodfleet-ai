const MenuItem = require("../models/MenuItem");
const Order = require("../models/Order");
const Restaurant = require("../models/Restaurant");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

async function estimateEta(items, distanceKm = 4.5) {
  const prep = Math.max(...items.map((item) => item.preparationTime || 18), 18);
  return Math.round(prep + distanceKm * 4 + items.length * 2);
}

const placeOrder = asyncHandler(async (req, res) => {
  const { items, restaurantId, address, paymentMethod = "stripe" } = req.body;
  const restaurant = await Restaurant.findById(restaurantId);
  if (!restaurant || !restaurant.approved) throw new ApiError(404, "Restaurant is not available");

  const menuItems = await MenuItem.find({ _id: { $in: items.map((item) => item.menuItemId) }, active: true });
  if (menuItems.length !== items.length) throw new ApiError(400, "One or more menu items are unavailable");

  const hydratedItems = items.map((requested) => {
    const menuItem = menuItems.find((item) => String(item._id) === String(requested.menuItemId));
    return {
      menuItem: menuItem._id,
      name: menuItem.name,
      quantity: requested.quantity,
      price: menuItem.price,
      preparationTime: menuItem.preparationTime
    };
  });
  const total = hydratedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryPartner = await User.findOne({ role: "delivery_partner", isBlocked: false }).sort({ earnings: 1 });

  const order = await Order.create({
    customer: req.user._id,
    restaurant: restaurantId,
    deliveryPartner: deliveryPartner?._id,
    items: hydratedItems,
    total,
    address,
    paymentMethod,
    paymentStatus: paymentMethod === "cash" ? "pending" : "created",
    etaMinutes: await estimateEta(hydratedItems),
    timeline: [{ status: "placed", note: "Order placed by customer" }]
  });

  const io = req.app.get("io");
  io?.to(`restaurant:${restaurantId}`).emit("order:new", order);
  if (deliveryPartner) io?.to(`user:${deliveryPartner._id}`).emit("order:assigned", order);

  res.status(201).json({ order });
});

const listOrders = asyncHandler(async (req, res) => {
  const query = {};
  if (req.user.role === "customer") query.customer = req.user._id;
  if (req.user.role === "delivery_partner") query.deliveryPartner = req.user._id;
  if (req.user.role === "restaurant_owner") {
    const restaurants = await Restaurant.find({ owner: req.user._id }).select("_id");
    query.restaurant = { $in: restaurants.map((restaurant) => restaurant._id) };
  }

  const orders = await Order.find(query)
    .populate("customer", "name phone")
    .populate("restaurant", "name area city")
    .populate("deliveryPartner", "name phone currentLocation")
    .sort({ createdAt: -1 })
    .limit(100);

  res.json({ orders });
});

const updateStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) throw new ApiError(404, "Order not found");

  order.status = req.body.status;
  order.timeline.push({ status: req.body.status, note: req.body.note || "Status updated" });
  if (req.body.status === "delivered") order.paymentStatus = "paid";
  await order.save();

  const io = req.app.get("io");
  io?.to(`order:${order._id}`).emit("order:status", order);
  io?.to(`user:${order.customer}`).emit("order:status", order);
  io?.to(`restaurant:${order.restaurant}`).emit("order:status", order);
  if (order.deliveryPartner) io?.to(`user:${order.deliveryPartner}`).emit("order:status", order);

  res.json({ order });
});

const assignDelivery = asyncHandler(async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { deliveryPartner: req.body.deliveryPartnerId },
    { new: true }
  );
  if (!order) throw new ApiError(404, "Order not found");
  req.app.get("io")?.to(`user:${req.body.deliveryPartnerId}`).emit("order:assigned", order);
  res.json({ order });
});

const getTracking = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("restaurant", "name area city coordinates")
    .populate("deliveryPartner", "name phone currentLocation");
  if (!order) throw new ApiError(404, "Order not found");
  res.json({ order });
});

module.exports = { placeOrder, listOrders, updateStatus, assignDelivery, getTracking };
