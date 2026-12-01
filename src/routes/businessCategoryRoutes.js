const express = require("express");

const {
  getBusinessCategories,
} = require("../controllers/businessCategoryController");

const router = express.Router();

router.get("/", getBusinessCategories);

module.exports = router;
