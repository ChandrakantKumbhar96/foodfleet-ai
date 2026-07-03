const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ["customer", "restaurant_owner", "delivery_partner", "admin"],
      required: true,
      index: true
    },
    phone: { type: String, required: true },
    address: {
      line1: String,
      area: String,
      city: { type: String, default: "Pune" },
      pincode: String
    },
    isBlocked: { type: Boolean, default: false, index: true },
    currentLocation: {
      lat: Number,
      lng: Number
    },
    earnings: { type: Number, default: 0 }
  },
  { timestamps: true }
);

userSchema.index({ email: 1, role: 1 });

module.exports = mongoose.model("User", userSchema);
