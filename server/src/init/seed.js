const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../../.env") });

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Food = require("../models/Food");
const Coupon = require("../models/Coupon");
const User = require("../models/User");
const { seedFoods, seedCoupons } = require("./seedData");

async function seed() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing in server/.env");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log(`Connected to MongoDB: ${mongoose.connection.name}`);

  for (const doc of seedFoods) {
    await Food.updateOne({ title: doc.title }, { $set: doc }, { upsert: true });
  }
  console.log(`Seeded ${seedFoods.length} food items.`);

  for (const doc of seedCoupons) {
    await Coupon.updateOne({ code: doc.code }, { $set: doc }, { upsert: true });
  }
  console.log(`Seeded ${seedCoupons.length} coupons.`);

  const demoExists = await User.findOne({ email: "foodie@demo.com" });
  if (!demoExists) {
    await User.create({
      name: "Aarav Sharma",
      email: "foodie@demo.com",
      phone: "9876543210",
      passwordHash: await bcrypt.hash("demo123", 10),
      role: "user"
    });
    console.log("Created demo user: foodie@demo.com / demo123");
  }

  const adminExists = await User.findOne({ email: "admin@foodie.com" });
  if (!adminExists) {
    await User.create({
      name: "Chef Vikram (Admin)",
      email: "admin@foodie.com",
      phone: "9999999999",
      passwordHash: await bcrypt.hash("admin123", 10),
      role: "admin"
    });
    console.log("Created demo admin: admin@foodie.com / admin123");
  }

  console.log("MongoDB seed complete!");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});