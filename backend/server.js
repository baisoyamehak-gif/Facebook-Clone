const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const userRoutes = require("./routes/userRoutes");

const app = express();

// Middleware
app.use(express.json());

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

// Routes
app.use("/api", userRoutes);

// MongoDB Connection + Server Start
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/fbclone")
  .then(() => {
    console.log("✅ MongoDB Connected");

    app.listen(5000, () => {
      console.log("🚀 Server running on http://localhost:5000");
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB Error:", err);
  });