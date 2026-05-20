/**
 * Run this script once to create an admin user:
 *   node backend/createAdmin.js
 */
require("dotenv").config({ path: require("path").join(__dirname, ".env") });
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User");

const ADMIN_EMAIL    = "admin@resideo.com";
const ADMIN_PASSWORD = "admin123";
const ADMIN_NAME     = "Admin";

async function main() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");

  const existing = await User.findOne({ email: ADMIN_EMAIL });

  if (existing) {
    // Update role to admin if not already
    existing.role = "admin";
    await existing.save();
    console.log(`✅ Existing user "${ADMIN_EMAIL}" updated to role: admin`);
  } else {
    const hashed = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await User.create({ name: ADMIN_NAME, email: ADMIN_EMAIL, password: hashed, role: "admin" });
    console.log(`✅ Admin user created: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
  }

  await mongoose.disconnect();
  process.exit(0);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
