require("dotenv").config();

const connectDB = require("../src/config/database");
const BusinessCategory = require("../src/models/BusinessCategory");

const categories = [
  { name: "Clothing", slug: "clothing", sortOrder: 1 },
  { name: "Textiles", slug: "textiles", sortOrder: 2 },
  { name: "Home and Living", slug: "home-and-living", sortOrder: 3 },
  { name: "Electronics", slug: "electronics", sortOrder: 4 },
  { name: "Footwear", slug: "footwear", sortOrder: 5 },
  {
    name: "Beauty and Personal Care",
    slug: "beauty-and-personal-care",
    sortOrder: 6,
  },
  {
    name: "Jewelry and Accessories",
    slug: "jewelry-and-accessories",
    sortOrder: 7,
  },
  {
    name: "Food and Beverages",
    slug: "food-and-beverages",
    sortOrder: 8,
  },
  {
    name: "Toys and Baby Products",
    slug: "toys-and-baby-products",
    sortOrder: 9,
  },
  { name: "Other", slug: "other", sortOrder: 10 },
];

const seedBusinessCategories = async () => {
  try {
    await connectDB();

    // Ensure the unique index exists before seeding
    await BusinessCategory.init();

    const operations = categories.map((category) => ({
      updateOne: {
        filter: { slug: category.slug },
        update: {
          $set: {
            name: category.name,
            sortOrder: category.sortOrder,
          },
          $setOnInsert: {
            slug: category.slug,
            isActive: true,
          },
        },
        upsert: true,
      },
    }));

    const result = await BusinessCategory.bulkWrite(operations);

    console.log("Business categories seeded successfully");
    console.log({
      inserted: result.upsertedCount,
      modified: result.modifiedCount,
      matched: result.matchedCount,
    });
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    const mongoose = require("mongoose");
    await mongoose.disconnect();
  }
};

seedBusinessCategories();