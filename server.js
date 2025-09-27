require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const propertyRoutes = require("./routes/propertyRoutes");

const app = express();
app.use(express.json());

//gi Use .env PORT or default
const PORT = process.env.PORT || 5000;

// MongoDB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err.message));

//  Routes
app.use("/properties", propertyRoutes);

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
