const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Post = require("../models/Post");

/* ================= MULTER CONFIG ================= */
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

/* ================= CREATE POST ================= */
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { user, userId, text } = req.body;

    if (!user || !text) {
      return res.status(400).json({ message: "User and text are required" });
    }

    const newPost = new Post({
      user,
      userId,
      text,
      image: req.file ? `http://localhost:5000/uploads/${req.file.filename}` : "",
      likes: [],
      comments: [],
    });

    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= GET ALL POSTS ================= */
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 }).populate("userId").populate("likes");
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= GET SINGLE POST ================= */
router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("likes").populate("comments.userId");
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= LIKE POST ================= */
router.put("/:id/like", async (req, res) => {
  try {
    const { userId } = req.body;
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    const userIdObj = userId.toString();
    const isLiked = post.likes.some(id => id.toString() === userIdObj);

    if (isLiked) {
      post.likes = post.likes.filter(id => id.toString() !== userIdObj);
    } else {
      post.likes.push(userId);
    }

    await post.save();
    res.json({ post, isLiked: !isLiked });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= ADD COMMENT ================= */
router.put("/:id/comment", async (req, res) => {
  try {
    const { userId, userName, userAvatar, text } = req.body;
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    const comment = {
      userId,
      userName,
      userAvatar,
      text,
      createdAt: new Date(),
    };

    post.comments.push(comment);
    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= DELETE COMMENT ================= */
router.put("/:id/comment/:commentId/delete", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments = post.comments.filter(c => c._id.toString() !== req.params.commentId);
    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= UPDATE POST ================= */
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { user, userId, text } = req.body;
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.userId.toString() !== userId) {
      return res.status(403).json({ message: "Not authorized to edit this post" });
    }

    post.text = text || post.text;
    if (req.file) {
      post.image = `http://localhost:5000/uploads/${req.file.filename}`;
    }

    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= DELETE POST ================= */
router.delete("/:id", async (req, res) => {
  try {
    const { userId } = req.body;
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.userId.toString() !== userId) {
      return res.status(403).json({ message: "Not authorized to delete this post" });
    }

    await Post.deleteOne({ _id: req.params.id });
    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;