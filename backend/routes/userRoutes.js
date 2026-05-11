// ============================================================
// routes/userRoutes.js
// ============================================================

const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

// ── User Schema ─────────────────────────────────────────────
const userSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true }, // plain text for now
  bio:      { type: String, default: "" },
  avatar:   { type: String, default: "" },
  posts: [
    {
      content:   String,
      likes:     { type: Number, default: 0 },
      createdAt: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

// ============================================================
// POST /api/login
// ============================================================
router.post("/login", async (req, res) => {
  const email = req.body.email.trim().toLowerCase();
  const password = req.body.password.trim();

  console.log("👉 Email:", email);
  console.log("👉 Password:", password);

  try {
    const user = await User.findOne({ email });

    console.log("👉 User from DB:", user);

    if (!user) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    // Simple password check (no bcrypt)
    const isMatch = password === user.password;

    console.log("👉 Password Match:", isMatch);

    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    return res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ============================================================
// SEED USERS (creates sample users)
// ============================================================
const seedUsers = async () => {
  const users = [
    {
      name: "Mehak Baisoya",
      email: "mehak@gmail.com",
      password: "12345",
      bio: "Coffee lover ☕",
      avatar: "https://i.pravatar.cc/150?img=47",
      posts: []
    },
    {
      name: "Bob Smith",
      email: "bob@gmail.com",
      password: "12345",
      bio: "Music & fitness 🎸",
      avatar: "https://i.pravatar.cc/150?img=12",
      posts: []
    }
  ];

  await User.deleteMany({});
  await User.insertMany(users);
};

// ============================================================
// GET /api/seed
// ============================================================
router.get("/seed", async (req, res) => {
  try {
    await seedUsers();
    res.json({
      success: true,
      message: "✅ Users created!",
      credentials: [
        { email: "mehak@gmail.com", password: "12345" },
        { email: "bob@gmail.com", password: "12345" }
      ]
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;