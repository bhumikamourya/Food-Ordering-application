const Food = require("../models/Food");
const Order = require("../models/Order");
const User = require("../models/User");

// GET /api/admin/stats
const getStats = async (req, res, next) => {
  try {
    const [foods, orders, totalCustomers] = await Promise.all([
      Food.find({}, "inStock").lean(),
      Order.find({}, "total status").lean(),
      User.countDocuments()
    ]);

    const activeOrders = orders.filter(
      (o) => !["Delivered", "Cancelled"].includes(o.status)
    ).length;

    const totalRevenue = orders
      .filter((o) => o.status !== "Cancelled")
      .reduce((sum, o) => sum + Number(o.total || 0), 0);

    return res.status(200).json({
      success: true,
      data: {
        totalRevenue: Math.round(totalRevenue),
        totalOrders: orders.length,
        activeOrders,
        totalDishes: foods.length,
        inStockDishes: foods.filter((f) => f.inStock !== false).length,
        totalCustomers
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats };