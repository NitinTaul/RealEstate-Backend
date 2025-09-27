const Property = require("../models/Property");

//Get all properties
exports.getProperties = async (req, res) => {
  try {
    const properties = await Property.find();
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get a single property by ID
exports.getProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

//Search properties by query, location, or bhk
exports.searchProperties = async (req, res) => {
  try {
    const { query = "", location = "", bhk } = req.query;

    let filter = {};

    if (query) {
      filter.$or = [
        { title: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } }
      ];
    }

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    if (bhk) {
      filter.bhk = parseInt(bhk);
    }

    // Simple semantic logic: map "cyberhub" to "Gurgaon"
    if (query.toLowerCase().includes("cyberhub")) {
      filter.location = { $regex: "gurgaon", $options: "i" };
    }

    const results = await Property.find(filter);
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get recommendations (same location and bhk)
exports.getRecommendations = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    const recommendations = await Property.find({
      _id: { $ne: property._id },
      location: property.location,
      bhk: property.bhk
    }).limit(3);

    res.json(recommendations);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
