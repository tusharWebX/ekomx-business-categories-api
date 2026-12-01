const express = require("express");

const businessCategoryRoutes = require("./routes/businessCategoryRoutes");

const app = express();

// Middleware
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "EkomX API is running",
  });
});

// Business category routes
app.use("/api/v1/business-categories", businessCategoryRoutes);

module.exports = app;