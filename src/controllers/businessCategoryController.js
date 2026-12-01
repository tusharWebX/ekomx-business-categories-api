const {
  getActiveBusinessCategories,
} = require("../services/businessCategoryService");

const getBusinessCategories = async (req, res) => {
  try {
    const categories = await getActiveBusinessCategories();
    
    return res.status(200).json({
      data: categories,
    });
  } catch (error) {
    console.error("Failed to fetch business categories:", error.message);

    return res.status(503).json({
      message: "Service temporarily unavailable",
    });
  }
};

module.exports = {
  getBusinessCategories,
};