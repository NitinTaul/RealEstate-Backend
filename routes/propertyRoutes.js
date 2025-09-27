const express = require("express");
const router = express.Router();
const propertyController = require("../controllers/propertyController");


router.get("/search/filter", propertyController.searchProperties);
router.get("/recommendations/:id", propertyController.getRecommendations);
router.get("/", propertyController.getProperties);
router.get("/:id", propertyController.getProperty);

module.exports = router;
