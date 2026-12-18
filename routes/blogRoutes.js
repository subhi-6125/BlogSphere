const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createBlog,
    getAllBlogs,
    getSingleBlog,
    getMyBlogs,
    updateBlog,
    deleteBlog
} = require("../controllers/blogController");

// Get all blogs
router.get("/", getAllBlogs);

// Get only logged-in user's blogs
router.get("/my-stories", protect, getMyBlogs);

// Get single blog
router.get("/:id", getSingleBlog);

// Create blog
router.post("/", protect, createBlog);

// Update blog
router.put("/:id", protect, updateBlog);

// Delete blog
router.delete("/:id", protect, deleteBlog);

module.exports = router;