const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const { listUsers, blockUser } = require("../controllers/userController");

const router = express.Router();

router.get("/", protect, authorize("admin"), listUsers);
router.patch("/:id/block", protect, authorize("admin"), blockUser);

module.exports = router;
