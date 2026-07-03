const Restaurant = require("../models/Restaurant");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const listRestaurants = asyncHandler(async (req, res) => {
  const { search, city, cuisine, approved = "true", page = 1, limit = 20 } = req.query;
  const query = {};

  if (approved !== "all") query.approved = approved === "true";
  if (city) query.city = new RegExp(city, "i");
  if (cuisine) query.cuisines = new RegExp(cuisine, "i");
  if (search) query.$text = { $search: search };

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Restaurant.find(query).populate("owner", "name email phone").sort({ rating: -1 }).skip(skip).limit(Number(limit)),
    Restaurant.countDocuments(query)
  ]);

  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) || 1 });
});

const getRestaurant = asyncHandler(async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id).populate("owner", "name email phone");
  if (!restaurant) throw new ApiError(404, "Restaurant not found");
  res.json({ restaurant });
});

const createRestaurant = asyncHandler(async (req, res) => {
  const restaurant = await Restaurant.create({
    ...req.body,
    owner: req.user._id,
    approved: req.user.role === "admin"
  });
  res.status(201).json({ restaurant });
});

const updateRestaurant = asyncHandler(async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) throw new ApiError(404, "Restaurant not found");

  const isOwner = String(restaurant.owner) === String(req.user._id);
  if (!isOwner && req.user.role !== "admin") {
    throw new ApiError(403, "Only owner or admin can update this restaurant");
  }

  Object.assign(restaurant, req.body);
  await restaurant.save();
  res.json({ restaurant });
});

const approveRestaurant = asyncHandler(async (req, res) => {
  const restaurant = await Restaurant.findByIdAndUpdate(
    req.params.id,
    { approved: req.body.approved },
    { new: true }
  );
  if (!restaurant) throw new ApiError(404, "Restaurant not found");
  res.json({ restaurant });
});

module.exports = { listRestaurants, getRestaurant, createRestaurant, updateRestaurant, approveRestaurant };
