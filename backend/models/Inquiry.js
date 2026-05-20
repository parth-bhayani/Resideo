const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true },
  property: { type: String, default: "" },
  message:  { type: String, required: true },
  status:   { type: String, enum: ["new", "replied", "closed"], default: "new" },
}, { timestamps: true });

module.exports = mongoose.model("Inquiry", inquirySchema);
