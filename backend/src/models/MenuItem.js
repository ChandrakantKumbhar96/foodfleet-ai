const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema(
  {
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true, index: true },
    name: { type: String, required: true, trim: true, text: true },
    category: { type: String, required: true, index: true },
    cuisine: { type: String, required: true, index: true },
    price: { type: Number, required: true, min: 1, index: true },
    isVeg: { type: Boolean, required: true, index: true },
    spiceLevel: { type: String, enum: ["mild", "medium", "spicy"], default: "medium", index: true },
    preparationTime: { type: Number, default: 18 },
    rating: { type: Number, default: 4.1, min: 0, max: 5, index: true },
    image: { type: String, default: "/assets/foodfleet-food-board.png" },
    stock: { type: Number, default: 40 },
    tags: [String],
    active: { type: Boolean, default: true, index: true }
  },
  { timestamps: true }
);

menuItemSchema.index({ name: "text", cuisine: "text", category: "text", tags: "text" });

module.exports = mongoose.model("MenuItem", menuItemSchema);
