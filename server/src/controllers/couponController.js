const Coupon = require("../models/Coupon");

function calculateCouponDiscount(coupon, subtotal, baseDeliveryFee) {
  if (!coupon || !coupon.active) {
    return {
      valid: false,
      discount: 0,
      freeDelivery: false,
      message: "Invalid or inactive coupon code."
    };
  }

  if (subtotal < (coupon.minOrder || 0)) {
    return {
      valid: false,
      discount: 0,
      freeDelivery: false,
      message: `Add ₹${coupon.minOrder - subtotal} more to apply ${coupon.code}.`
    };
  }

  if (coupon.discountType === "percent") {
    let discount = Math.round((subtotal * coupon.value) / 100);
    if (coupon.maxDiscount > 0) discount = Math.min(discount, coupon.maxDiscount);
    return {
      valid: true,
      discount,
      freeDelivery: false,
      message: `${coupon.code} applied! You saved ₹${discount}.`
    };
  }

  if (coupon.discountType === "flat") {
    const discount = Math.min(coupon.value, subtotal);
    return {
      valid: true,
      discount,
      freeDelivery: false,
      message: `${coupon.code} applied! You saved ₹${discount}.`
    };
  }

  if (coupon.discountType === "freeDelivery") {
    return {
      valid: true,
      discount: baseDeliveryFee,
      freeDelivery: true,
      message: `${coupon.code} applied! Delivery is free.`
    };
  }

  return {
    valid: false,
    discount: 0,
    freeDelivery: false,
    message: "Unsupported coupon type."
  };
}

async function findCouponByCode(code) {
  const normalized = String(code || "").trim().toUpperCase();
  if (!normalized) return null;
  return Coupon.findOne({ code: normalized }).lean();
}

// GET /api/coupons
const getCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find({ active: true }).lean();
    return res.status(200).json({ success: true, data: coupons });
  } catch (error) {
    next(error);
  }
};

// POST /api/coupons/validate
const validateCoupon = async (req, res, next) => {
  try {
    const code = String(req.body.code || "").trim().toUpperCase();
    const subtotal = Number(req.body.subtotal) || 0;
    const baseDeliveryFee = subtotal >= 399 ? 0 : 40;

    if (!code) {
      return res
        .status(400)
        .json({ success: false, message: "Please enter a coupon code." });
    }

    const coupon = await findCouponByCode(code);
    if (!coupon) {
      return res
        .status(404)
        .json({ success: false, message: `Coupon "${code}" not found.` });
    }

    const result = calculateCouponDiscount(coupon, subtotal, baseDeliveryFee);
    if (!result.valid) {
      return res.status(400).json({ success: false, message: result.message });
    }

    return res.status(200).json({
      success: true,
      message: result.message,
      data: {
        code: coupon.code,
        description: coupon.description,
        discountType: coupon.discountType,
        discount: result.discount,
        freeDelivery: result.freeDelivery
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCoupons,
  validateCoupon,
  findCouponByCode,
  calculateCouponDiscount
};