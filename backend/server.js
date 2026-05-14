const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

const connectDB = require("./config/db");

const app = express();

/* ================= CONNECT DATABASE ================= */

connectDB();

/* ================= MIDDLEWARE ================= */

app.use(
  cors({
    origin: "*",
  })
);

app.use(express.json());

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);

/* ================= ROUTES ================= */

app.use(
  "/api/auth",
  require("./routes/authRoutes")
);

app.use(
  "/api/posts",
  require("./routes/postRoutes")
);

app.use(
  "/api/user",
  require("./routes/userRoutes")
);

/* ================= TEST ROUTE ================= */

app.get("/", (req, res) => {
  res.send("API Running...");
});

/* ================= SERVER ================= */

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});