const express = require("express");
const { z } = require("zod");
const validate = require("../middleware/validate");
const { protect, authorize } = require("../middleware/auth");
const { listMenuItems, createMenuItem, updateMenuItem, deleteMenuItem } = require("../controllers/menuController");

const router = express.Router();

const menuSchema = z.object({
  body: z.object({
    restaurant: z.string(),
    name: z.string().min(2),
    category: z.string().min(2),
    cuisine: z.string().min(2),
    price: z.number().positive(),
    isVeg: z.boolean(),
    spiceLevel: z.enum(["mild", "medium", "spicy"]).optional(),
    preparationTime: z.number().positive().optional(),
    rating: z.number().min(0).max(5).optional(),
    image: z.string().optional(),
    stock: z.number().optional(),
    tags: z.array(z.string()).optional()
  })
});

router.get("/", listMenuItems);
router.post("/", protect, authorize("restaurant_owner", "admin"), validate(menuSchema), createMenuItem);
router.put("/:id", protect, authorize("restaurant_owner", "admin"), updateMenuItem);
router.delete("/:id", protect, authorize("restaurant_owner", "admin"), deleteMenuItem);

module.exports = router;
