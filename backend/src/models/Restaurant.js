const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true, text: true },
    city: { type: String, required: true, index: true },
    area: { type: String, required: true, index: true },
    cuisines: [{ type: String, index: true }],
    rating: { type: Number, default: 4.2, min: 0, max: 5, index: true },
    approved: { type: Boolean, default: false, index: true },
    image: { type: String, default: "/assets/foodfleet-food-board.png" },
    description: String,
    openTime: { type: String, default: "10:00" },
    closeTime: { type: String, default: "23:00" },
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  { timestamps: true }
);

restaurantSchema.index({ name: "text", area: "text", cuisines: "text" });

module.exports = mongoose.model("Restaurant", restaurantSchema);
