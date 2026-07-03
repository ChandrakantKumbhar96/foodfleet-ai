const express = require("express");
const { z } = require("zod");
const validate = require("../middleware/validate");
const { protect, authorize } = require("../middleware/auth");
const { createReview, listReviews } = require("../controllers/reviewController");

const router = express.Router();

router.get("/", protect, listReviews);
router.post(
  "/",
  protect,
  authorize("customer"),
  validate(
    z.object({
      body: z.object({
        order: z.string(),
        menuItem: z.string().optional(),
        rating: z.number().min(1).max(5),
        comment: z.string().min(3)
      })
    })
  ),
  createReview
);

module.exports = router;
