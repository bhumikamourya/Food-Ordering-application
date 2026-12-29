const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { signToken, sanitizeUser } = require("../middleware/auth");

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const phone = String(req.body.phone || "").trim();
    const password = String(req.body.password || "");

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required."
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters."
      });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists."
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      phone,
      passwordHash,
      role: "user"
    });

    const token = signToken(user);
    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: { token, user: sanitizeUser(user) }
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const token = signToken(user);
    return res.status(200).json({
      success: true,
      message: "Welcome back!",
      data: { token, user: sanitizeUser(user) }
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/me
const getMe = (req, res) => {
  return res.status(200).json({ success: true, data: req.user });
};

// PATCH /api/auth/profile
const updateProfile = async (req, res, next) => {
  try {
    const update = {};
    if (req.body.name !== undefined) {
      const name = String(req.body.name).trim();
      if (name) update.name = name;
    }
    if (req.body.phone !== undefined) {
      update.phone = String(req.body.phone).trim();
    }

    const user = await User.findByIdAndUpdate(req.user._id, update, {
      new: true,
      runValidators: true
    });

    return res.status(200).json({ success: true, data: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/addresses
const addAddress = async (req, res, next) => {
  try {
    const { label, line1, line2, city, state, pincode, phone, isDefault } =
      req.body;

    if (!line1 || !city || !pincode) {
      return res.status(400).json({
        success: false,
        message: "Address line, city, and pincode are required."
      });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const address = {
      label: String(label || "Home").trim(),
      line1: String(line1).trim(),
      line2: String(line2 || "").trim(),
      city: String(city).trim(),
      state: String(state || "").trim(),
      pincode: String(pincode).trim(),
      phone: String(phone || user.phone || "").trim(),
      isDefault: Boolean(isDefault)
    };

    if (address.isDefault || user.addresses.length === 0) {
      user.addresses.forEach((a) => (a.isDefault = false));
      address.isDefault = true;
    }

    user.addresses.push(address);
    await user.save();

    return res.status(201).json({ success: true, data: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/auth/addresses/:addressId
const deleteAddress = async (req, res, next) => {
  try {
    const { addressId } = req.params;
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    user.addresses = user.addresses.filter(
      (a) => String(a._id) !== String(addressId)
    );
    if (user.addresses.length > 0 && !user.addresses.some((a) => a.isDefault)) {
      user.addresses[0].isDefault = true;
    }

    await user.save();
    return res.status(200).json({ success: true, data: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/favorites/:foodId
const toggleFavorite = async (req, res, next) => {
  try {
    const { foodId } = req.params;
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const exists = user.favorites.includes(foodId);
    user.favorites = exists
      ? user.favorites.filter((id) => id !== foodId)
      : [...user.favorites, foodId];

    await user.save();
    return res.status(200).json({ success: true, data: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  addAddress,
  deleteAddress,
  toggleFavorite
};