const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  category: { type: String, default: "General" },
  excerpt:  { type: String, default: "" },
  image:    { type: String, default: "" },
  status:   { type: String, enum: ["draft", "published"], default: "draft" },
  featured: { type: Boolean, default: false },
  date:     { type: String, default: "" },
}, { timestamps: true });

module.exports = mongoose.model("Blog", blogSchema);
