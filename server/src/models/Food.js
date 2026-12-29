const mongoose = require("mongoose");

const addOnSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 }
  },
  { _id: false }
);

const reviewSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    userName: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, trim: true, default: "" },
    createdAt: { type: Date, default: Date.now }
  },
  { _id: true }
);

const foodSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    Image: { type: String, required: true },
    Price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, trim: true },
    Description: { type: String, default: "" },
    isVeg: { type: Boolean, default: true },
    rating: { type: Number, default: 4.6, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    deliveryTime: { type: String, default: "25-30 min" },
    tag: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    inStock: { type: Boolean, default: true },
    calories: { type: Number, default: 420 },
    serves: { type: String, default: "1-2" },
    addOns: { type: [addOnSchema], default: [] },
    reviews: { type: [reviewSchema], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Food", foodSchema);