const mongoose = require("mongoose");
const BusinessCategory = require("../models/BusinessCategory");

const getActiveBusinessCategories = async () => {
  // Check whether MongoDB is connected
  if (mongoose.connection.readyState !== 1) {
    throw new Error("Database connection is unavailable");
  }

  const categories = await BusinessCategory.find({ isActive: true })
    .sort("sortOrder name")
    .select("_id name slug")
    .lean();

  return categories.map((category) => ({
    id: category._id.toString(),
    name: category.name,
    slug: category.slug,
  }));
};

module.exports = {
  getActiveBusinessCategories,
};
