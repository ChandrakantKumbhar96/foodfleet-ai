const express = require("express");
const { z } = require("zod");
const validate = require("../middleware/validate");
const { protect, authorize } = require("../middleware/auth");
const { placeOrder, listOrders, updateStatus, assignDelivery, getTracking } = require("../controllers/orderController");

const router = express.Router();

const placeOrderSchema = z.object({
  body: z.object({
    restaurantId: z.string(),
    paymentMethod: z.enum(["cash", "stripe"]).optional(),
    items: z.array(z.object({ menuItemId: z.string(), quantity: z.number().int().min(1) })).min(1),
    address: z.object({
      line1: z.string(),
      area: z.string(),
      city: z.string(),
      pincode: z.string().optional()
    })
  })
});

const statusSchema = z.object({
  body: z.object({
    status: z.enum([
      "placed",
      "confirmed",
      "preparing",
      "ready",
      "picked_up",
      "out_for_delivery",
      "delivered",
      "cancelled",
      "rejected"
    ]),
    note: z.string().optional()
  })
});

router.get("/", protect, listOrders);
router.post("/", protect, authorize("customer"), validate(placeOrderSchema), placeOrder);
router.get("/:id/tracking", protect, getTracking);
router.patch("/:id/status", protect, authorize("restaurant_owner", "delivery_partner", "admin"), validate(statusSchema), updateStatus);
router.patch("/:id/assign", protect, authorize("admin"), assignDelivery);

module.exports = router;
