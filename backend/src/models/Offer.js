const mongoose = require("mongoose");

const offerSchema = new mongoose.Schema(
  {
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true, index: true },
    menuItem: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem", index: true },
    title: { type: String, required: true },
    discountPercent: { type: Number, min: 1, max: 80, required: true },
    reason: String,
    active: { type: Boolean, default: true, index: true },
    validUntil: Date
  },
  { timestamps: true }
);

module.exports = mongoose.model("Offer", offerSchema);
