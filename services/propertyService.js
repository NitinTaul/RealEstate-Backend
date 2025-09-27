// services/propertyService.js
const Property = require("../models/Property");

// Get all properties with pagination
 
const getAll = async (page = 1, limit = 20) => {
  try {
    const skip = (page - 1) * limit;
    const properties = await Property.find().skip(skip).limit(limit);
    const total = await Property.countDocuments();

    return { total, page, pages: Math.ceil(total / limit), properties };
  } catch (err) {
    throw err;
  }
};

//Get a property by ID
 
const getById = async (id) => {
  return await Property.findById(id);
};


// Search properties (with semantic simulation)
const search = async ({ query, bhk, location }) => {
  const filter = {};

  // Exact filters
  if (bhk) filter.bhk = bhk;
  if (location) filter.location = new RegExp(location, "i");

  // Semantic map for fallback
  const semanticMap = {
    cyberhub: "Gurgaon",
    hinjewadi: "Pune",
    andheri: "Mumbai",
    baner: "Pune",
  };

  let semanticLocation = null;

  if (query) {
    const q = query.toLowerCase();
    const words = q.split(/\s+/).filter(Boolean);

    //Detect semantic location from query
    for (const key in semanticMap) {
      if (q.includes(key)) {
        semanticLocation = semanticMap[key];
        break;
      }
    }

    if (semanticLocation) {
      filter.location = new RegExp(semanticLocation, "i");
    }

    const stopwords = ["in", "near", "at", "with", "and"];
    const keywords = words.filter(w => !stopwords.includes(w));

    if (keywords.length > 0) {
      filter.$or = keywords.flatMap(word => [
        { title: new RegExp(word, "i") },
        { description: new RegExp(word, "i") },
        { type: new RegExp(word, "i") },
        { location: new RegExp(word, "i") },
      ]);
    }
  }

  return await Property.find(filter);
};

// Get similar properties (recommendations) based on location + BHK
 
const getRecommendations = async (id) => {
  const property = await Property.findById(id);
  if (!property) return null;

  return await Property.find({
    _id: { $ne: id },
    location: property.location,
    bhk: property.bhk,
  }).limit(3);
};

// Create a new property
const create = async (data) => {
  const property = new Property(data);
  return await property.save();
};

// Update property by ID
 
const update = async (id, data) => {
  return await Property.findByIdAndUpdate(id, data, { new: true });
};

//Delete property by ID

const remove = async (id) => {
  return await Property.findByIdAndDelete(id);
};

module.exports = {
  getAll,
  getById,
  search,
  getRecommendations,
  create,
  update,
  remove,
};
