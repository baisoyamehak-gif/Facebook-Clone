const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

/* ================= CONNECT DATABASE ================= */

connectDB();

/* ================= MIDDLEWARE ================= */
app.use("/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);
app.use(cors());
app.use(express.json());

/* ================= ROUTES ================= */

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/posts", require("./routes/postRoutes"));
app.use("/api/user", require("./routes/userRoutes"));

/* ================= SERVER ================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});