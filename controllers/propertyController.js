const propertyService = require("../services/propertyService");
const Property = require("../models/propertyModel"); 

// Get all properties with pagination
exports.getProperties = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const result = await propertyService.getAll(page, limit);

    res.status(200).json({
      success: true,
      total: result.total,
      page: result.page,
      pages: result.pages,
      properties: result.properties,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// Get single property by ID
exports.getProperty = async (req, res) => {
  try {
    const property = await propertyService.getById(req.params.id);
    if (!property) {
      return res.status(404).json({ success: false, message: "Property not found" });
    }
    res.status(200).json({ success: true, property });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Search properties (query, bhk, location)
exports.searchProperties = async (req, res) => {
  try {
    const results = await propertyService.search(req.query);
    res.status(200).json({
      success: true,
      count: results.length,
      properties: results,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET /recommendations/:id - Return 3 similar properties
exports.getRecommendations = async (req, res) => {
  try {
    const { id } = req.params;

    const property = await Property.findById(id.trim());
    if (!property) {
      return res.status(404).json({ success: false, message: "Property not found" });
    }

    // Find similar properties with same location & bhk, exclude the original
    const recommendations = await Property.find({
      _id: { $ne: property._id },
      location: property.location,
      bhk: property.bhk,
    }).limit(3);

    res.status(200).json({
      success: true,
      recommendations,
    });
  } catch (err) {
    console.error("❌ Error in getRecommendations:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

//  Create new property
exports.createProperty = async (req, res) => {
  try {
    const property = new Property(req.body);
    await property.save();
    res.status(201).json({ success: true, property });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Update property
exports.updateProperty = async (req, res) => {
  try {
    const updated = await Property.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Property not found" });
    }
    res.status(200).json({ success: true, property: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Delete property
exports.deleteProperty = async (req, res) => {
  try {
    const deleted = await Property.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Property not found" });
    }
    res.status(200).json({ success: true, message: "Property deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
