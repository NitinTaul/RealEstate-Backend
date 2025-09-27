require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const propertyRoutes = require("./routes/propertyRoutes");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

// Base route
app.get("/", (req, res) => {
  res.send("🏡 Real Estate API is running...");
});

// Routes
app.use("/properties", propertyRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
