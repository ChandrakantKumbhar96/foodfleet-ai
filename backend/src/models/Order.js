const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    menuItem: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem" },
    name: String,
    quantity: { type: Number, default: 1 },
    price: Number
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true, index: true },
    deliveryPartner: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
    items: [orderItemSchema],
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: [
        "placed",
        "confirmed",
        "preparing",
        "ready",
        "picked_up",
        "out_for_delivery",
        "delivered",
        "cancelled",
        "rejected"
      ],
      default: "placed",
      index: true
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "created", "paid", "failed", "refunded"],
      default: "pending",
      index: true
    },
    paymentMethod: { type: String, enum: ["cash", "stripe"], default: "stripe" },
    stripeSessionId: String,
    etaMinutes: Number,
    address: {
      line1: String,
      area: String,
      city: String,
      pincode: String
    },
    deliveryLocation: {
      lat: Number,
      lng: Number
    },
    timeline: [
      {
        status: String,
        at: { type: Date, default: Date.now },
        note: String
      }
    ]
  },
  { timestamps: true }
);

orderSchema.index({ createdAt: -1, restaurant: 1, status: 1 });

module.exports = mongoose.model("Order", orderSchema);
