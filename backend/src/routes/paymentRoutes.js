const express = require("express");
const { z } = require("zod");
const validate = require("../middleware/validate");
const { protect, authorize } = require("../middleware/auth");
const { createSession } = require("../controllers/paymentController");

const router = express.Router();

router.post(
  "/create-checkout-session",
  protect,
  authorize("customer"),
  validate(z.object({ body: z.object({ orderId: z.string() }) })),
  createSession
);

module.exports = router;
