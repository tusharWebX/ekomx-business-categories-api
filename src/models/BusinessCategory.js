const mongoose = require("mongoose");

const businessCategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    collection: "business_categories",
  },
);

const BusinessCategory = mongoose.model(
  "BusinessCategory",
  businessCategorySchema,
);

module.exports = BusinessCategory;