const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema({
  title: String,
  location: String,
  bhk: Number,
  price: Number,
  description: String,
  createdAt: { type: Date, default: Date.now },
});

const Property = mongoose.models.Property || mongoose.model("Property", propertySchema);

module.exports = Property;
