// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { auth, adminOnly } = require("../middleware/authMiddleware");

// Create user
router.post("/register", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send(user);
});

// GET /api/users — admin only, returns name + email + role + createdAt
router.get("/", auth, adminOnly, async (req, res) => {
  try {
    const users = await User.find({}, "name email role createdAt").sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;