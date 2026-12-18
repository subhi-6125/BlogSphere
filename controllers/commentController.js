
const Comment = require("../models/Comment");
const Blog = require("../models/Blog");

// ADD COMMENT
const addComment = async (req, res) => {
    try {
        const { content } = req.body;
        const { blogId } = req.params;

        if (!content || !content.trim()) {
            return res.status(400).json({
                success: false,
                message: "Comment content is required"
            });
        }

        const blog = await Blog.findById(blogId);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        const comment = await Comment.create({
            content,
            blog: blogId,
            author: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Comment added successfully",
            comment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET COMMENTS
const getComments = async (req, res) => {
    try {
        const comments = await Comment.find({
            blog: req.params.blogId
        })
            .populate("author", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: comments.length,
            comments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE COMMENT
const deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.commentId);

        if (!comment) {
            return res.status(404).json({
                success: false,
                message: "Comment not found"
            });
        }

        if (comment.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You can only delete your own comments"
            });
        }

        await Comment.findByIdAndDelete(req.params.commentId);

        res.status(200).json({
            success: true,
            message: "Comment deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addComment,
    getComments,
    deleteComment
};
