const express = require("express");
const {
  getCoupons,
  validateCoupon
} = require("../controllers/couponController");

const router = express.Router();

router.get("/", getCoupons);
router.post("/validate", validateCoupon);

module.exports = router;