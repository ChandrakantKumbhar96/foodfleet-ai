const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const listUsers = asyncHandler(async (req, res) => {
  const { role, search } = req.query;
  const query = {};
  if (role) query.role = role;
  if (search) query.$or = [{ name: new RegExp(search, "i") }, { email: new RegExp(search, "i") }];

  const users = await User.find(query).select("-passwordHash").sort({ createdAt: -1 }).limit(200);
  res.json({ users });
});

const blockUser = asyncHandler(async (req, res) => {
  if (String(req.user._id) === String(req.params.id)) throw new ApiError(400, "Admin cannot block self");
  const user = await User.findByIdAndUpdate(req.params.id, { isBlocked: req.body.isBlocked }, { new: true }).select(
    "-passwordHash"
  );
  if (!user) throw new ApiError(404, "User not found");
  res.json({ user });
});

module.exports = { listUsers, blockUser };
