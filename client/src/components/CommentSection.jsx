
import { useEffect, useState } from "react";
import { MessageCircle, Send, Trash2 } from "lucide-react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function CommentSection({ blogId }) {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [comments, setComments] = useState([]);
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const fetchComments = async () => {
        try {
            const response = await API.get(`/comments/${blogId}`);
            setComments(response.data.comments || []);
        } catch (error) {
            console.error("Unable to load comments", error);
        }
    };

    useEffect(() => {
        fetchComments();
    }, [blogId]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            navigate("/login");
            return;
        }

        if (!content.trim()) return;

        try {
            setLoading(true);
            await API.post(`/comments/${blogId}`, { content });
            setContent("");
            await fetchComments();
        } catch (error) {
            alert(error.response?.data?.message || "Unable to add comment");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (commentId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this comment?"
        );

        if (!confirmed) return;

        try {
            setDeletingId(commentId);

            await API.delete(`/comments/delete/${commentId}`);

            setComments(prev =>
                prev.filter(comment => comment._id !== commentId)
            );
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to delete comment"
            );
        } finally {
            setDeletingId(null);
        }
    };

    const getAuthorId = (author) => {
        if (!author) return null;
        return typeof author === "object" ? author._id : author;
    };

    const currentUserId = user?._id || user?.id;

    return (
        <section className="comments-section">
            <div className="section-heading">
                <MessageCircle size={22} />
                <h2>Reader Conversations</h2>
                <span>{comments.length}</span>
            </div>

            <form className="comment-form" onSubmit={handleSubmit}>
                <textarea
                    placeholder="Share your thoughts..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows="4"
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Posting..." : "Post Comment"}
                    <Send size={16} />
                </button>
            </form>

            <div className="comment-list">
                {comments.length === 0 ? (
                    <p className="empty-comments">
                        No conversations yet. Be the first to share your thoughts.
                    </p>
                ) : (
                    comments.map((comment) => {
                        const isOwner =
                            currentUserId &&
                            getAuthorId(comment.author)?.toString() ===
                            currentUserId.toString();

                        return (
                            <article className="comment-item" key={comment._id}>
                                <div className="comment-avatar">
                                    {(comment.author?.name || "R")
                                        .charAt(0)
                                        .toUpperCase()}
                                </div>

                                <div className="comment-details">
                                    <h4>
                                        {comment.author?.name || "Reader"}
                                    </h4>

                                    <p>{comment.content}</p>

                                    <small>
                                        {new Date(
                                            comment.createdAt
                                        ).toLocaleDateString("en-IN")}
                                    </small>

                                    {isOwner && (
                                        <button
                                            type="button"
                                            className="delete-comment-btn"
                                            onClick={() => handleDelete(comment._id)}
                                            disabled={deletingId === comment._id}
                                        >
                                            <Trash2 size={15} />
                                            {deletingId === comment._id
                                                ? "Deleting..."
                                                : "Delete"}
                                        </button>
                                    )}
                                </div>
                            </article>
                        );
                    })
                )}
            </div>
        </section>
    );
}

export default CommentSection;
