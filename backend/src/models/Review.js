const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true, index: true },
    menuItem: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem" },
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
    rating: { type: Number, required: true, min: 1, max: 5, index: true },
    comment: { type: String, required: true },
    sentiment: { type: String, enum: ["positive", "neutral", "negative"], default: "neutral", index: true },
    aspect: { type: String, enum: ["food", "delivery", "packaging", "price", "hygiene"], default: "food" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", reviewSchema);
