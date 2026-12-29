const express = require("express");
const {
  getAllFoods,
  getCategories,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
  addReview
} = require("../controllers/foodController");
const { requireAuth, requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/categories", getCategories);
router.get("/", getAllFoods);
router.get("/:id", getFoodById);
router.post("/:id/reviews", requireAuth, addReview);

router.post("/", requireAuth, requireAdmin, createFood);
router.put("/:id", requireAuth, requireAdmin, updateFood);
router.delete("/:id", requireAuth, requireAdmin, deleteFood);

module.exports = router;