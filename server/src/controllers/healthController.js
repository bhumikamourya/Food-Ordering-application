const mongoose = require("mongoose");

exports.getHealth = (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    success: databaseConnected,
    message: databaseConnected
      ? "Food API is running"
      : "Database is disconnected",
    data: {
      api: "ok",
      database: databaseConnected ? "connected" : "disconnected",
      timestamp: new Date().toISOString()
    }
  });
};