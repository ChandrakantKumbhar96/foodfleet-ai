require("dotenv").config({ path: "../../.env" });

const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const Restaurant = require("../models/Restaurant");
const MenuItem = require("../models/MenuItem");
const Order = require("../models/Order");
const Review = require("../models/Review");
const Offer = require("../models/Offer");

const password = "Password@123";

const customerNames = [
  "Aarav Joshi",
  "Diya Patil",
  "Rohan Kulkarni",
  "Sneha Deshmukh",
  "Vivaan Shah",
  "Anaya Pawar",
  "Omkar Jadhav",
  "Isha Mehta",
  "Kabir More",
  "Riya Nair",
  "Sahil Chavan",
  "Mira Bhosale",
  "Aditya Iyer",
  "Kavya Rane",
  "Atharva Gokhale",
  "Priya Menon",
  "Neel Kadam",
  "Tanvi Apte",
  "Harsh Vaidya",
  "Nisha Sawant"
];

const deliveryNames = [
  "Sameer Shinde",
  "Rahul Pawar",
  "Kunal Salunkhe",
  "Akash Mhatre",
  "Pratik Gaikwad",
  "Nikhil Naik",
  "Farhan Shaikh",
  "Siddharth Thakur"
];

const restaurantSeeds = [
  ["Puneri Tadka", "FC Road", "Pune", ["Maharashtrian", "Fast Food"]],
  ["Mumbai Masala House", "Dadar", "Mumbai", ["North Indian", "Maharashtrian"]],
  ["Kothrud Kitchen", "Kothrud", "Pune", ["South Indian", "Desserts"]],
  ["Bandra Bowl Co.", "Bandra", "Mumbai", ["Chinese", "Fast Food"]],
  ["Viman Nagar Biryani", "Viman Nagar", "Pune", ["North Indian", "Biryani"]],
  ["Thane Spice Route", "Naupada", "Mumbai", ["Chinese", "North Indian"]],
  ["Aundh Healthy Bites", "Aundh", "Pune", ["Healthy", "South Indian"]],
  ["Colaba Coastal Curry", "Colaba", "Mumbai", ["Seafood", "Maharashtrian"]],
  ["Hinjewadi Lunch Box", "Hinjewadi", "Pune", ["North Indian", "Fast Food"]],
  ["Andheri Dessert Studio", "Andheri", "Mumbai", ["Desserts", "Fast Food"]]
];

const dishes = [
  ["Misal Pav", "Maharashtrian", "Snacks", 130, true, "spicy", 16],
  ["Vada Pav", "Maharashtrian", "Snacks", 55, true, "medium", 8],
  ["Pav Bhaji", "Maharashtrian", "Main Course", 170, true, "medium", 18],
  ["Sabudana Khichdi", "Maharashtrian", "Breakfast", 115, true, "mild", 12],
  ["Puran Poli", "Maharashtrian", "Desserts", 95, true, "mild", 14],
  ["Chicken Kolhapuri", "Maharashtrian", "Main Course", 310, false, "spicy", 28],
  ["Paneer Tikka", "North Indian", "Starter", 260, true, "medium", 20],
  ["Butter Chicken", "North Indian", "Main Course", 340, false, "medium", 30],
  ["Dal Makhani", "North Indian", "Main Course", 220, true, "mild", 24],
  ["Chole Bhature", "North Indian", "Main Course", 190, true, "medium", 18],
  ["Rajma Rice", "North Indian", "Main Course", 180, true, "mild", 18],
  ["Chicken Biryani", "Biryani", "Main Course", 290, false, "medium", 32],
  ["Veg Dum Biryani", "Biryani", "Main Course", 240, true, "medium", 30],
  ["Masala Dosa", "South Indian", "Breakfast", 140, true, "medium", 14],
  ["Idli Sambar", "South Indian", "Breakfast", 95, true, "mild", 10],
  ["Medu Vada", "South Indian", "Snacks", 105, true, "mild", 12],
  ["Uttapam", "South Indian", "Breakfast", 150, true, "medium", 15],
  ["Hakka Noodles", "Chinese", "Main Course", 180, true, "medium", 16],
  ["Chicken Schezwan Rice", "Chinese", "Main Course", 240, false, "spicy", 18],
  ["Veg Manchurian", "Chinese", "Starter", 185, true, "spicy", 17],
  ["Peri Peri Fries", "Fast Food", "Snacks", 125, true, "spicy", 8],
  ["Cheese Burger", "Fast Food", "Main Course", 210, true, "medium", 12],
  ["Chicken Wrap", "Fast Food", "Main Course", 230, false, "medium", 14],
  ["Aamras Bowl", "Desserts", "Desserts", 120, true, "mild", 6],
  ["Gulab Jamun", "Desserts", "Desserts", 90, true, "mild", 5],
  ["Rasgulla", "Desserts", "Desserts", 95, true, "mild", 5],
  ["Solkadhi", "Maharashtrian", "Beverage", 75, true, "mild", 5],
  ["Kombdi Vade", "Maharashtrian", "Main Course", 330, false, "spicy", 28],
  ["Fish Thali", "Seafood", "Main Course", 390, false, "medium", 30],
  ["Prawn Curry Rice", "Seafood", "Main Course", 420, false, "spicy", 32],
  ["Sprout Salad", "Healthy", "Salads", 140, true, "mild", 8],
  ["Millet Khichdi", "Healthy", "Main Course", 190, true, "mild", 18]
];

function emailFrom(name, suffix) {
  return `${name.toLowerCase().replace(/[^a-z]/g, ".")}.${suffix}@foodfleet.test`;
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

async function seed() {
  await connectDB();
  await Promise.all([
    User.deleteMany({}),
    Restaurant.deleteMany({}),
    MenuItem.deleteMany({}),
    Order.deleteMany({}),
    Review.deleteMany({}),
    Offer.deleteMany({})
  ]);

  const passwordHash = await bcrypt.hash(password, 10);
  const admin = await User.create({
    name: "Admin FoodFleet",
    email: "admin@foodfleet.test",
    passwordHash,
    role: "admin",
    phone: "9000000001",
    address: { line1: "CDAC Innovation Center", area: "Kharadi", city: "Pune", pincode: "411014" }
  });

  const customers = await User.insertMany(
    customerNames.map((name, index) => ({
      name,
      email: emailFrom(name, "customer"),
      passwordHash,
      role: "customer",
      phone: `98${String(10000000 + index).slice(0, 8)}`,
      address: {
        line1: `${index + 11}, Sai Residency`,
        area: index % 2 ? "Kothrud" : "Hinjewadi",
        city: index % 3 ? "Pune" : "Mumbai",
        pincode: index % 3 ? "411038" : "400050"
      }
    }))
  );

  const deliveryPartners = await User.insertMany(
    deliveryNames.map((name, index) => ({
      name,
      email: emailFrom(name, "rider"),
      passwordHash,
      role: "delivery_partner",
      phone: `97${String(20000000 + index).slice(0, 8)}`,
      earnings: 600 + index * 75,
      currentLocation: { lat: 18.52 + index * 0.01, lng: 73.85 + index * 0.01 },
      address: { line1: `${index + 4}, Rider Colony`, area: "Baner", city: "Pune", pincode: "411045" }
    }))
  );

  const owners = await User.insertMany(
    restaurantSeeds.map(([name], index) => ({
      name: `${name} Owner`,
      email: `owner${index + 1}@foodfleet.test`,
      passwordHash,
      role: "restaurant_owner",
      phone: `96${String(30000000 + index).slice(0, 8)}`,
      address: { line1: `${index + 2}, Market Road`, area: "Camp", city: "Pune", pincode: "411001" }
    }))
  );

  const restaurants = await Restaurant.insertMany(
    restaurantSeeds.map(([name, area, city, cuisines], index) => ({
      owner: owners[index]._id,
      name,
      area,
      city,
      cuisines,
      rating: Number((4 + Math.random() * 0.9).toFixed(1)),
      approved: index !== 8,
      description: `${name} serves interview-demo ready Indian food operations data.`,
      coordinates: { lat: 18.51 + index * 0.018, lng: 73.82 + index * 0.015 }
    }))
  );

  const menuDocs = [];
  restaurants.forEach((restaurant, restaurantIndex) => {
    for (let i = 0; i < 9; i += 1) {
      const dish = dishes[(restaurantIndex * 5 + i) % dishes.length];
      menuDocs.push({
        restaurant: restaurant._id,
        name: dish[0],
        cuisine: dish[1],
        category: dish[2],
        price: dish[3] + (restaurantIndex % 3) * 15,
        isVeg: dish[4],
        spiceLevel: dish[5],
        preparationTime: dish[6],
        rating: Number((4 + Math.random() * 0.8).toFixed(1)),
        stock: 20 + ((restaurantIndex + i) % 30),
        tags: [dish[1].toLowerCase(), dish[2].toLowerCase(), dish[5]]
      });
    }
  });
  const menuItems = await MenuItem.insertMany(menuDocs);

  const statuses = ["placed", "confirmed", "preparing", "ready", "picked_up", "out_for_delivery", "delivered"];
  const orders = [];
  for (let i = 0; i < 200; i += 1) {
    const restaurant = pick(restaurants);
    const restaurantItems = menuItems.filter((item) => String(item.restaurant) === String(restaurant._id));
    const lineCount = 1 + (i % 3);
    const orderItems = Array.from({ length: lineCount }).map(() => {
      const item = pick(restaurantItems);
      return { menuItem: item._id, name: item.name, quantity: 1 + (i % 2), price: item.price };
    });
    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const status = statuses[i % statuses.length];
    orders.push({
      customer: pick(customers)._id,
      restaurant: restaurant._id,
      deliveryPartner: pick(deliveryPartners)._id,
      items: orderItems,
      total,
      status,
      paymentStatus: status === "delivered" ? "paid" : "pending",
      paymentMethod: i % 4 === 0 ? "cash" : "stripe",
      etaMinutes: 24 + (i % 18),
      address: pick(customers).address,
      createdAt: new Date(Date.now() - i * 6 * 60 * 60 * 1000),
      timeline: [{ status: "placed", note: "Seed order created" }, { status, note: "Seed status snapshot" }]
    });
  }
  const orderDocs = await Order.insertMany(orders);

  const comments = [
    "Food was hot and the packaging was clean.",
    "Delivery was late but the taste was good.",
    "Paneer quality was excellent and price was fair.",
    "Packaging leaked and hygiene needs improvement.",
    "Loved the spicy flavour and quick rider update.",
    "The portion felt small for the price."
  ];
  const reviews = Array.from({ length: 100 }).map((_, index) => {
    const order = orderDocs[index % orderDocs.length];
    const comment = comments[index % comments.length];
    const sentiment = comment.includes("late") || comment.includes("leaked") || comment.includes("small") ? "negative" : "positive";
    const aspect = comment.includes("Delivery") || comment.includes("rider") ? "delivery" : comment.includes("price") ? "price" : comment.includes("Packaging") ? "packaging" : "food";
    return {
      customer: order.customer,
      restaurant: order.restaurant,
      menuItem: order.items[0].menuItem,
      order: order._id,
      rating: sentiment === "negative" ? 3 : 5,
      comment,
      sentiment,
      aspect
    };
  });
  await Review.insertMany(reviews);

  await Offer.insertMany(
    restaurants.slice(0, 5).map((restaurant, index) => ({
      restaurant: restaurant._id,
      menuItem: menuItems[index]._id,
      title: `${15 + index * 5}% smart surplus discount`,
      discountPercent: 15 + index * 5,
      reason: "Generated from low-demand inventory forecast",
      validUntil: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
    }))
  );

  console.log("Seed complete");
  console.table({
    admin: admin.email,
    password,
    customers: customers.length,
    owners: owners.length,
    deliveryPartners: deliveryPartners.length,
    restaurants: restaurants.length,
    menuItems: menuItems.length,
    orders: orderDocs.length,
    reviews: reviews.length
  });
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
