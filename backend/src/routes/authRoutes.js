const express = require("express");
const { z } = require("zod");
const validate = require("../middleware/validate");
const { protect } = require("../middleware/auth");
const { register, login, me } = require("../controllers/authController");

const router = express.Router();

const registerSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(["customer", "restaurant_owner", "delivery_partner", "admin"]),
    phone: z.string().min(10),
    address: z
      .object({
        line1: z.string().optional(),
        area: z.string().optional(),
        city: z.string().optional(),
        pincode: z.string().optional()
      })
      .optional()
  })
});

const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(1)
  })
});

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.get("/me", protect, me);

module.exports = router;
