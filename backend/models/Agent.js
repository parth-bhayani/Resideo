const mongoose = require("mongoose");

const agentSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  title:    { type: String, default: "" },
  email:    { type: String, required: true },
  phone:    { type: String, default: "" },
  bio:      { type: String, default: "" },
  image:    { type: String, default: "" },
  status:   { type: String, enum: ["active", "inactive"], default: "active" },
  listings: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model("Agent", agentSchema);
