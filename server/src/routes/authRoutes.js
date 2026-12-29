const express = require("express");
const {
  register,
  login,
  getMe,
  updateProfile,
  addAddress,
  deleteAddress,
  toggleFavorite
} = require("../controllers/authController");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", requireAuth, getMe);
router.patch("/profile", requireAuth, updateProfile);
router.post("/addresses", requireAuth, addAddress);
router.delete("/addresses/:addressId", requireAuth, deleteAddress);
router.post("/favorites/:foodId", requireAuth, toggleFavorite);

module.exports = router;