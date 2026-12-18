
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    addComment,
    getComments,
    deleteComment
} = require("../controllers/commentController");

// GET COMMENTS
router.get("/:blogId", getComments);

// ADD COMMENT
router.post("/:blogId", protect, addComment);

// DELETE COMMENT
router.delete("/delete/:commentId", protect, deleteComment);

module.exports = router;
