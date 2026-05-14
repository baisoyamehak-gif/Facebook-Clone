// ============================================================
// routes/userRoutes.js
// ============================================================

const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");

// ============================================================
// SEED USERS (creates sample users)
// ============================================================
const seedUsers = async () => {
  const hashedPassword1 = await bcrypt.hash("12345", 10);
  const hashedPassword2 = await bcrypt.hash("12345", 10);
  
  const users = [
    {
      name: "Mehak Baisoya",
      email: "mehak@gmail.com",
      password: hashedPassword1,
      bio: "Coffee lover ☕",
      avatar: "https://i.pravatar.cc/150?img=47",
    },
    {
      name: "Bob Smith",
      email: "bob@gmail.com",
      password: hashedPassword2,
      bio: "Music & fitness 🎸",
      avatar: "https://i.pravatar.cc/150?img=12",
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