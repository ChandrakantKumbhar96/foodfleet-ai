const MenuItem = require("../models/MenuItem");
const Restaurant = require("../models/Restaurant");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const listMenuItems = asyncHandler(async (req, res) => {
  const {
    search,
    restaurantId,
    cuisine,
    category,
    minPrice,
    maxPrice,
    diet,
    spiceLevel,
    rating,
    page = 1,
    limit = 24
  } = req.query;
  const query = { active: true };

  if (search) query.$text = { $search: search };
  if (restaurantId) query.restaurant = restaurantId;
  if (cuisine) query.cuisine = new RegExp(cuisine, "i");
  if (category) query.category = new RegExp(category, "i");
  if (diet === "veg") query.isVeg = true;
  if (diet === "non-veg") query.isVeg = false;
  if (spiceLevel) query.spiceLevel = spiceLevel;
  if (rating) query.rating = { $gte: Number(rating) };
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    MenuItem.find(query).populate("restaurant", "name area city rating").sort({ rating: -1 }).skip(skip).limit(Number(limit)),
    MenuItem.countDocuments(query)
  ]);

  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) || 1 });
});

const createMenuItem = asyncHandler(async (req, res) => {
  const restaurant = await Restaurant.findById(req.body.restaurant);
  if (!restaurant) throw new ApiError(404, "Restaurant not found");

  const isOwner = String(restaurant.owner) === String(req.user._id);
  if (!isOwner && req.user.role !== "admin") {
    throw new ApiError(403, "Only restaurant owner or admin can add menu items");
  }

  const item = await MenuItem.create(req.body);
  res.status(201).json({ item });
});

const updateMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findById(req.params.id).populate("restaurant");
  if (!item) throw new ApiError(404, "Menu item not found");

  const isOwner = String(item.restaurant.owner) === String(req.user._id);
  if (!isOwner && req.user.role !== "admin") {
    throw new ApiError(403, "Only restaurant owner or admin can update menu items");
  }

  Object.assign(item, req.body);
  await item.save();
  res.json({ item });
});

const deleteMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findById(req.params.id).populate("restaurant");
  if (!item) throw new ApiError(404, "Menu item not found");

  const isOwner = String(item.restaurant.owner) === String(req.user._id);
  if (!isOwner && req.user.role !== "admin") {
    throw new ApiError(403, "Only restaurant owner or admin can delete menu items");
  }

  item.active = false;
  await item.save();
  res.json({ item });
});

module.exports = { listMenuItems, createMenuItem, updateMenuItem, deleteMenuItem };
