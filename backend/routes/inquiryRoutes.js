const express = require("express");
const router = express.Router();
const Inquiry = require("../models/Inquiry");
const { auth, adminOnly } = require("../middleware/authMiddleware");

// POST /api/inquiries — public (contact form)
router.post("/", async (req, res) => {
  try {
    const { name, email, property, message } = req.body;
    if (!name || !email || !message)
      return res.status(400).json({ message: "Name, email and message required." });
    const inquiry = await Inquiry.create({ name, email, property, message });
    res.status(201).json({ message: "Inquiry submitted.", inquiry });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/inquiries — admin only
router.get("/", auth, adminOnly, async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/inquiries/:id/status — admin only
router.put("/:id/status", auth, adminOnly, async (req, res) => {
  try {
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!inquiry) return res.status(404).json({ message: "Not found." });
    res.json(inquiry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/inquiries/:id — admin only
router.delete("/:id", auth, adminOnly, async (req, res) => {
  try {
    await Inquiry.findByIdAndDelete(req.params.id);
    res.json({ message: "Inquiry deleted." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
