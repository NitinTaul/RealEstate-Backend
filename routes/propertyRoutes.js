// routes/propertyRoutes.js
const express = require("express");
const router = express.Router();
const propertyController = require("../controllers/propertyController");


//  Get all properties (with pagination)
router.get("/", propertyController.getProperties);

//  Search properties (hybrid / semantic)
router.get("/search/query", propertyController.searchProperties);

// Get 3 similar properties based on location + bhk
router.get('/recommendations/:id', propertyController.getRecommendations);


//  Get single property by ID
router.get("/:id", propertyController.getProperty);

// Create a new property
router.post("/", propertyController.createProperty);

// Update property by ID
router.put("/:id", propertyController.updateProperty);

// Delete property by ID
router.delete("/:id", propertyController.deleteProperty);

module.exports = router;
