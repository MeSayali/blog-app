require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Post = require("./models/Post");

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Connect DB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ MongoDB Error:", err));


// ================= ROUTES =================

// Create post
app.post("/api/posts", async (req, res) => {
  try {
    const { title, content, image } = req.body;
    const post = new Post({ title, content, image: image || null });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get posts
app.get("/api/posts", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete
app.delete("/api/posts/:id", async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ================= FRONTEND SERVE (ADD THIS PART) =================



// ================= SERVER =================

app.listen(3000, "0.0.0.0", () => {
  console.log("🚀 Server running on port 3000");
});