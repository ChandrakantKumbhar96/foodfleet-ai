const express = require("express");
const { z } = require("zod");
const validate = require("../middleware/validate");
const { protect, authorize } = require("../middleware/auth");
const {
  listRestaurants,
  getRestaurant,
  createRestaurant,
  updateRestaurant,
  approveRestaurant
} = require("../controllers/restaurantController");

const router = express.Router();

const restaurantSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    city: z.string().min(2),
    area: z.string().min(2),
    cuisines: z.array(z.string()).min(1),
    rating: z.number().min(0).max(5).optional(),
    image: z.string().optional(),
    description: z.string().optional(),
    openTime: z.string().optional(),
    closeTime: z.string().optional(),
    coordinates: z.object({ lat: z.number(), lng: z.number() }).optional()
  })
});

router.get("/", listRestaurants);
router.get("/:id", getRestaurant);
router.post("/", protect, authorize("restaurant_owner", "admin"), validate(restaurantSchema), createRestaurant);
router.put("/:id", protect, authorize("restaurant_owner", "admin"), updateRestaurant);
router.patch("/:id/approval", protect, authorize("admin"), approveRestaurant);

module.exports = router;
