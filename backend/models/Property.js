const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema({
  title:       { type: String, required: true },
  price:       { type: String, required: true },
  type:        { type: String, enum: ["sale", "rent"], default: "sale" },
  status:      { type: String, enum: ["active", "featured", "sold", "inactive"], default: "active" },
  beds:        { type: Number, default: 0 },
  baths:       { type: Number, default: 0 },
  sqft:        { type: Number, default: 0 },
  location:    { type: String, default: "" },
  description: { type: String, default: "" },
  image:       { type: String, default: "" },
  agent:       { type: String, default: "" },
}, { timestamps: true });

module.exports = mongoose.model("Property", propertySchema);
