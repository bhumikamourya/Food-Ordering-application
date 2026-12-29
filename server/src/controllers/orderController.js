const mongoose = require("mongoose");
const Food = require("../models/Food");
const Order = require("../models/Order");
const {
  findCouponByCode,
  calculateCouponDiscount
} = require("./couponController");

const VALID_STATUSES = [
  "Order Placed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
  "Cancelled"
];

const STATUS_NOTES = {
  "Order Placed": "Order received by Foodie Kitchen",
  Preparing: "Chefs are freshly preparing your dishes",
  "Out for Delivery": "Delivery partner is on the way to your doorstep",
  Delivered: "Order delivered. Enjoy your meal!",
  Cancelled: "Order has been cancelled"
};

const STATUS_ETA = {
  "Order Placed": 30,
  Preparing: 20,
  "Out for Delivery": 10,
  Delivered: 0,
  Cancelled: 0
};

// POST /api/orders
const createOrder = async (req, res, next) => {
  try {
    const {
      items,
      deliveryAddress,
      paymentMethod,
      deliveryInstructions,
      couponCode
    } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "Your cart is empty." });
    }

    if (
      !deliveryAddress ||
      !deliveryAddress.line1 ||
      !deliveryAddress.city ||
      !deliveryAddress.pincode ||
      !deliveryAddress.phone
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide complete delivery address and phone number."
      });
    }

    const validItems = [];
    let subtotal = 0;

    for (const rawItem of items) {
      if (!mongoose.Types.ObjectId.isValid(rawItem.foodId)) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid item in cart." });
      }

      const food = await Food.findById(rawItem.foodId).lean();
      if (!food) {
        return res.status(400).json({
          success: false,
          message: "One of the items in your cart is no longer available."
        });
      }

      const quantity = Math.max(1, Number(rawItem.quantity) || 1);
      const addOns = Array.isArray(rawItem.addOns)
        ? rawItem.addOns.map((a) => ({
            name: String(a.name),
            price: Math.max(0, Number(a.price) || 0)
          }))
        : [];
      const addOnTotal = addOns.reduce((sum, a) => sum + a.price, 0);
      const lineTotal = (Number(food.Price) + addOnTotal) * quantity;
      subtotal += lineTotal;

      validItems.push({
        foodId: String(food._id),
        title: food.title,
        image: food.Image,
        price: Number(food.Price),
        quantity,
        addOns,
        specialInstructions: String(rawItem.specialInstructions || "").trim(),
        lineTotal
      });
    }

    const baseDeliveryFee = subtotal >= 399 ? 0 : 40;
    let deliveryFee = baseDeliveryFee;
    let discount = 0;
    let appliedCoupon = "";

    if (couponCode) {
      const coupon = await findCouponByCode(couponCode);
      if (coupon) {
        const calc = calculateCouponDiscount(coupon, subtotal, baseDeliveryFee);
        if (calc.valid) {
          appliedCoupon = coupon.code;
          if (calc.freeDelivery) {
            deliveryFee = 0;
          } else {
            discount = calc.discount;
          }
        }
      }
    }

    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = Math.round(taxableAmount * 0.05);
    const total = Math.max(0, taxableAmount + tax + deliveryFee);
    const safePayment = ["UPI", "Card", "Cash on Delivery"].includes(
      paymentMethod
    )
      ? paymentMethod
      : "UPI";

    const orderNumber = `FD-${Date.now().toString().slice(-6)}`;

    const order = await Order.create({
      orderNumber,
      userId: String(req.user._id),
      userName: req.user.name,
      userEmail: req.user.email,
      items: validItems,
      deliveryAddress: {
        label: String(deliveryAddress.label || "Home").trim(),
        line1: String(deliveryAddress.line1).trim(),
        line2: String(deliveryAddress.line2 || "").trim(),
        city: String(deliveryAddress.city).trim(),
        state: String(deliveryAddress.state || "").trim(),
        pincode: String(deliveryAddress.pincode).trim(),
        phone: String(deliveryAddress.phone).trim()
      },
      paymentMethod: safePayment,
      paymentStatus: safePayment === "Cash on Delivery" ? "Pending" : "Paid",
      deliveryInstructions: String(deliveryInstructions || "").trim(),
      couponCode: appliedCoupon,
      subtotal,
      discount,
      deliveryFee,
      tax,
      total,
      status: "Order Placed",
      estimatedMinutes: 30,
      timeline: [
        {
          status: "Order Placed",
          note: STATUS_NOTES["Order Placed"],
          at: new Date()
        }
      ]
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      data: order
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/my
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: String(req.user._id) })
      .sort({ createdAt: -1 })
      .lean();
    return res
      .status(200)
      .json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/:id
const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { $or: [{ _id: id }, { orderNumber: id }] }
      : { orderNumber: id };

    const order = await Order.findOne(query).lean();
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found." });
    }

    if (
      String(order.userId) !== String(req.user._id) &&
      req.user.role !== "admin"
    ) {
      return res
        .status(403)
        .json({ success: false, message: "Not authorized to view this order." });
    }

    return res.status(200).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/orders/:id/cancel
const cancelOrder = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid order ID." });
    }

    const order = await Order.findById(id);
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found." });
    }

    if (
      String(order.userId) !== String(req.user._id) &&
      req.user.role !== "admin"
    ) {
      return res
        .status(403)
        .json({ success: false, message: "Not authorized." });
    }

    if (["Delivered", "Cancelled", "Out for Delivery"].includes(order.status)) {
      return res.status(400).json({
        success: false,
        message: `Cannot cancel order once it is ${order.status}.`
      });
    }

    order.status = "Cancelled";
    order.estimatedMinutes = 0;
    if (order.paymentStatus === "Paid") order.paymentStatus = "Refunded";
    order.timeline.push({
      status: "Cancelled",
      note: "Cancelled by user",
      at: new Date()
    });
    await order.save();

    return res
      .status(200)
      .json({ success: true, message: "Order cancelled", data: order });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders (Admin)
const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 }).lean();
    return res
      .status(200)
      .json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/orders/:id/status (Admin)
const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid order ID." });
    }

    const status = String(req.body.status || "").trim();
    const note = String(req.body.note || STATUS_NOTES[status] || "").trim();

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Allowed: ${VALID_STATUSES.join(", ")}`
      });
    }

    const order = await Order.findById(id);
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found." });
    }

    order.status = status;
    order.estimatedMinutes = STATUS_ETA[status] ?? 0;
    if (status === "Delivered") order.paymentStatus = "Paid";
    if (status === "Cancelled" && order.paymentStatus === "Paid") {
      order.paymentStatus = "Refunded";
    }
    order.timeline.push({ status, note, at: new Date() });
    await order.save();

    return res.status(200).json({
      success: true,
      message: `Order updated to ${status}`,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getAllOrders,
  updateOrderStatus
};