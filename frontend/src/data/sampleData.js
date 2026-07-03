export const foodImage = "/assets/foodfleet-food-board.png";

export const sampleRestaurants = [
  { _id: "r1", name: "Puneri Tadka", area: "FC Road", city: "Pune", cuisines: ["Maharashtrian", "Fast Food"], rating: 4.7, image: foodImage, approved: true },
  { _id: "r2", name: "Mumbai Masala House", area: "Dadar", city: "Mumbai", cuisines: ["North Indian", "Maharashtrian"], rating: 4.5, image: foodImage, approved: true },
  { _id: "r3", name: "Kothrud Kitchen", area: "Kothrud", city: "Pune", cuisines: ["South Indian", "Desserts"], rating: 4.4, image: foodImage, approved: true },
  { _id: "r4", name: "Viman Nagar Biryani", area: "Viman Nagar", city: "Pune", cuisines: ["Biryani", "North Indian"], rating: 4.8, image: foodImage, approved: true }
];

export const sampleMenu = [
  { _id: "m1", restaurant: sampleRestaurants[0], name: "Misal Pav", cuisine: "Maharashtrian", category: "Snacks", price: 130, isVeg: true, spiceLevel: "spicy", preparationTime: 16, rating: 4.7, image: foodImage },
  { _id: "m2", restaurant: sampleRestaurants[0], name: "Vada Pav", cuisine: "Maharashtrian", category: "Snacks", price: 55, isVeg: true, spiceLevel: "medium", preparationTime: 8, rating: 4.5, image: foodImage },
  { _id: "m3", restaurant: sampleRestaurants[1], name: "Butter Chicken", cuisine: "North Indian", category: "Main Course", price: 340, isVeg: false, spiceLevel: "medium", preparationTime: 30, rating: 4.6, image: foodImage },
  { _id: "m4", restaurant: sampleRestaurants[2], name: "Masala Dosa", cuisine: "South Indian", category: "Breakfast", price: 140, isVeg: true, spiceLevel: "medium", preparationTime: 14, rating: 4.4, image: foodImage },
  { _id: "m5", restaurant: sampleRestaurants[3], name: "Chicken Biryani", cuisine: "Biryani", category: "Main Course", price: 290, isVeg: false, spiceLevel: "medium", preparationTime: 32, rating: 4.8, image: foodImage },
  { _id: "m6", restaurant: sampleRestaurants[1], name: "Paneer Tikka", cuisine: "North Indian", category: "Starter", price: 260, isVeg: true, spiceLevel: "medium", preparationTime: 20, rating: 4.6, image: foodImage },
  { _id: "m7", restaurant: sampleRestaurants[2], name: "Gulab Jamun", cuisine: "Desserts", category: "Desserts", price: 90, isVeg: true, spiceLevel: "mild", preparationTime: 5, rating: 4.3, image: foodImage },
  { _id: "m8", restaurant: sampleRestaurants[0], name: "Pav Bhaji", cuisine: "Maharashtrian", category: "Main Course", price: 170, isVeg: true, spiceLevel: "medium", preparationTime: 18, rating: 4.5, image: foodImage }
];

export const sampleOrders = [
  { _id: "o1", restaurant: sampleRestaurants[0], items: [{ name: "Misal Pav", quantity: 2, price: 130 }], total: 260, status: "preparing", etaMinutes: 28, paymentStatus: "paid", createdAt: new Date().toISOString() },
  { _id: "o2", restaurant: sampleRestaurants[3], items: [{ name: "Chicken Biryani", quantity: 1, price: 290 }], total: 290, status: "out_for_delivery", etaMinutes: 18, paymentStatus: "paid", createdAt: new Date().toISOString() },
  { _id: "o3", restaurant: sampleRestaurants[2], items: [{ name: "Masala Dosa", quantity: 3, price: 140 }], total: 420, status: "delivered", etaMinutes: 0, paymentStatus: "paid", createdAt: new Date(Date.now() - 86400000).toISOString() }
];

export const revenueData = [
  { date: "Mon", amount: 42000 },
  { date: "Tue", amount: 51000 },
  { date: "Wed", amount: 46000 },
  { date: "Thu", amount: 62000 },
  { date: "Fri", amount: 73000 },
  { date: "Sat", amount: 91000 },
  { date: "Sun", amount: 85000 }
];

export const demandData = [
  { name: "Paneer", demand: 58 },
  { name: "Biryani", demand: 74 },
  { name: "Misal", demand: 49 },
  { name: "Dosa", demand: 43 },
  { name: "Dessert", demand: 32 }
];

export const sentimentData = [
  { name: "Positive", value: 68 },
  { name: "Neutral", value: 20 },
  { name: "Negative", value: 12 }
];
