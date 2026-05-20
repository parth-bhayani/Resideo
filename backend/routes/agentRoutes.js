const express = require("express");
const router = express.Router();
const Agent = require("../models/Agent");
const { auth, adminOnly } = require("../middleware/authMiddleware");

// GET /api/agents — public
router.get("/", async (req, res) => {
  try {
    const agents = await Agent.find().sort({ createdAt: -1 });
    res.json(agents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/agents/:id — public
router.get("/:id", async (req, res) => {
  try {
    const agent = await Agent.findById(req.params.id);
    if (!agent) return res.status(404).json({ message: "Not found." });
    res.json(agent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/agents — admin only
router.post("/", auth, adminOnly, async (req, res) => {
  try {
    const agent = await Agent.create(req.body);
    res.status(201).json(agent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/agents/:id — admin only
router.put("/:id", auth, adminOnly, async (req, res) => {
  try {
    const agent = await Agent.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!agent) return res.status(404).json({ message: "Not found." });
    res.json(agent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/agents/:id — admin only
router.delete("/:id", auth, adminOnly, async (req, res) => {
  try {
    await Agent.findByIdAndDelete(req.params.id);
    res.json({ message: "Agent removed." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
