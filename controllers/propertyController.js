const propertyService = require("../services/propertyService");

// 🏠 Get all properties
exports.getProperties = async (req, res) => {
  try {
    const properties = await propertyService.getAll();
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// 📍 Get single property
exports.getProperty = async (req, res) => {
  try {
    const property = await propertyService.getById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// 🔍 Search with filters
exports.searchProperties = async (req, res) => {
  try {
    const results = await propertyService.search(req.query);
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// 🧠 Get property recommendations
exports.getRecommendations = async (req, res) => {
  try {
    const recommendations = await propertyService.getRecommendations(req.params.id);
    if (!recommendations) {
      return res.status(404).json({ message: "Property not found" });
    }
    res.json(recommendations);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
