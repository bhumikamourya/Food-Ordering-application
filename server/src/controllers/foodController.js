const mongoose = require("mongoose");
const Food = require("../models/Food");

function sortFoods(list, sort) {
  const arr = [...list];
  switch (sort) {
    case "price_asc":
      return arr.sort((a, b) => a.Price - b.Price);
    case "price_desc":
      return arr.sort((a, b) => b.Price - a.Price);
    case "rating_desc":
      return arr.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    case "newest":
      return arr.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    default:
      return arr.sort(
        (a, b) =>
          Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
          (b.rating || 0) - (a.rating || 0)
      );
  }
}

// GET /api/foods
const getAllFoods = async (req, res, next) => {
  try {
    const { category, search, veg, sort, featured } = req.query;
    const filter = {};

    if (category && category !== "All") {
      const safeCat = String(category)
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.category = { $regex: `^${safeCat}$`, $options: "i" };
    }

    if (veg === "true") filter.isVeg = true;
    if (veg === "false") filter.isVeg = false;
    if (featured === "true") filter.featured = true;

    if (search) {
      const safeSearch = String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { title: { $regex: safeSearch, $options: "i" } },
        { category: { $regex: safeSearch, $options: "i" } },
        { Description: { $regex: safeSearch, $options: "i" } },
        { tag: { $regex: safeSearch, $options: "i" } }
      ];
    }

    let foods = await Food.find(filter).lean();
    foods = sortFoods(foods, sort);

    return res.status(200).json({
      success: true,
      count: foods.length,
      data: foods
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/foods/categories
const getCategories = async (req, res, next) => {
  try {
    const foods = await Food.find({}, "category").lean();
    const counts = foods.reduce((acc, f) => {
      acc[f.category] = (acc[f.category] || 0) + 1;
      return acc;
    }, {});

    const categories = Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    return res.status(200).json({ success: true, data: categories });
  } catch (error) {
    next(error);
  }
};

// GET /api/foods/:id
const getFoodById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid food ID" });
    }

    const food = await Food.findById(id);
    if (!food) {
      return res
        .status(404)
        .json({ success: false, message: "Food item not found" });
    }

    return res.status(200).json({ success: true, data: food });
  } catch (error) {
    next(error);
  }
};

// POST /api/foods (Admin)
const createFood = async (req, res, next) => {
  try {
    const {
      title,
      Image,
      Price,
      category,
      Description,
      isVeg,
      deliveryTime,
      tag,
      featured,
      inStock,
      calories,
      serves,
      addOns
    } = req.body;

    if (!title || Price === undefined || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, price, and category are required."
      });
    }

    const food = await Food.create({
      title: String(title).trim(),
      Image: String(
        Image ||
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=900&q=85"
      ).trim(),
      Price: Number(Price),
      category: String(category).trim(),
      Description: String(Description || "").trim(),
      isVeg: isVeg !== undefined ? Boolean(isVeg) : true,
      deliveryTime: String(deliveryTime || "25-30 min").trim(),
      tag: String(tag || "New").trim(),
      featured: Boolean(featured),
      inStock: inStock !== undefined ? Boolean(inStock) : true,
      calories: Number(calories) || 420,
      serves: String(serves || "1-2").trim(),
      addOns: Array.isArray(addOns) ? addOns : []
    });

    return res
      .status(201)
      .json({ success: true, message: "Dish created", data: food });
  } catch (error) {
    next(error);
  }
};

// PUT /api/foods/:id (Admin)
const updateFood = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid food ID" });
    }

    const allowed = [
      "title",
      "Image",
      "Price",
      "category",
      "Description",
      "isVeg",
      "deliveryTime",
      "tag",
      "featured",
      "inStock",
      "calories",
      "serves",
      "addOns"
    ];

    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        updates[key] =
          key === "Price" || key === "calories"
            ? Number(req.body[key])
            : req.body[key];
      }
    }

    const food = await Food.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    });
    if (!food) {
      return res
        .status(404)
        .json({ success: false, message: "Food item not found" });
    }

    return res
      .status(200)
      .json({ success: true, message: "Dish updated", data: food });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/foods/:id (Admin)
const deleteFood = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid food ID" });
    }

    const food = await Food.findByIdAndDelete(id);
    if (!food) {
      return res
        .status(404)
        .json({ success: false, message: "Food item not found" });
    }

    return res.status(200).json({ success: true, message: "Dish deleted" });
  } catch (error) {
    next(error);
  }
};

// POST /api/foods/:id/reviews (Auth)
const addReview = async (req, res, next) => {
  try {
    const { id } = req.params;
    const rating = Number(req.body.rating);
    const comment = String(req.body.comment || "").trim();

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid food ID" });
    }

    if (!rating || rating < 1 || rating > 5) {
      return res
        .status(400)
        .json({ success: false, message: "Rating must be between 1 and 5." });
    }

    const food = await Food.findById(id);
    if (!food) {
      return res
        .status(404)
        .json({ success: false, message: "Food item not found" });
    }

    food.reviews.unshift({
      userId: String(req.user._id),
      userName: req.user.name,
      rating,
      comment,
      createdAt: new Date()
    });

    const avg =
      food.reviews.reduce((sum, r) => sum + Number(r.rating), 0) /
      food.reviews.length;
    food.rating = Number(avg.toFixed(1));
    food.reviewCount = Math.max((food.reviewCount || 0) + 1, food.reviews.length);

    await food.save();
    return res
      .status(201)
      .json({ success: true, message: "Review submitted", data: food });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllFoods,
  getCategories,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
  addReview
};