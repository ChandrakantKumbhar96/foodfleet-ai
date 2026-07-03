const Order = require("../models/Order");
const Review = require("../models/Review");
const MenuItem = require("../models/MenuItem");
const Restaurant = require("../models/Restaurant");
const User = require("../models/User");

async function platformAnalytics() {
  const [orders, users, restaurants, reviews] = await Promise.all([
    Order.find().populate("restaurant").lean(),
    User.find().lean(),
    Restaurant.find().lean(),
    Review.find().lean()
  ]);

  const revenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
  const statusCounts = orders.reduce((acc, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1;
    return acc;
  }, {});
  const revenueByDay = orders.reduce((acc, order) => {
    const day = new Date(order.createdAt).toISOString().slice(0, 10);
    acc[day] = (acc[day] || 0) + order.total;
    return acc;
  }, {});
  const topRestaurants = restaurants
    .map((restaurant) => ({
      name: restaurant.name,
      revenue: orders
        .filter((order) => String(order.restaurant?._id || order.restaurant) === String(restaurant._id))
        .reduce((sum, order) => sum + order.total, 0),
      rating: restaurant.rating
    }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  return {
    revenue,
    orderCount: orders.length,
    userCount: users.length,
    restaurantCount: restaurants.length,
    reviewCount: reviews.length,
    statusCounts,
    revenueByDay: Object.entries(revenueByDay).map(([date, amount]) => ({ date, amount })),
    topRestaurants
  };
}

async function restaurantAnalytics(restaurantId) {
  const [orders, reviews, menuItems] = await Promise.all([
    Order.find({ restaurant: restaurantId }).lean(),
    Review.find({ restaurant: restaurantId }).lean(),
    MenuItem.find({ restaurant: restaurantId }).lean()
  ]);

  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  const dishMap = {};
  orders.forEach((order) => {
    order.items.forEach((item) => {
      dishMap[item.name] = (dishMap[item.name] || 0) + item.quantity;
    });
  });

  const sentiment = reviews.reduce(
    (acc, review) => {
      acc[review.sentiment] = (acc[review.sentiment] || 0) + 1;
      return acc;
    },
    { positive: 0, neutral: 0, negative: 0 }
  );

  return {
    revenue,
    liveOrders: orders.filter((order) => !["delivered", "cancelled", "rejected"].includes(order.status)).length,
    menuCount: menuItems.length,
    averageRating: reviews.length ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 4.2,
    topDishes: Object.entries(dishMap)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5),
    sentiment
  };
}

module.exports = { platformAnalytics, restaurantAnalytics };
