
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    Calendar,
    UserCircle,
    Copy,
    Check,
    Trash2
} from "lucide-react";

import API from "../services/api";
import CommentSection from "../components/CommentSection";
import { useAuth } from "../context/AuthContext";

function BlogDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const response = await API.get(`/blogs/${id}`);
                setBlog(response.data.blog);
            } catch (err) {
                setError("Unable to find this story.");
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2500);
        } catch (err) {
            setError("Unable to copy link.");
        }
    };

    const handleDeleteBlog = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this blog post?"
        );

        if (!confirmed) return;

        try {
            setDeleting(true);

            await API.delete(`/blogs/${id}`);

            alert("Blog post deleted successfully!");
            navigate("/");
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to delete blog post."
            );
        } finally {
            setDeleting(false);
        }
    };

    if (loading) {
        return (
            <p className="loading-message">
                Opening your story...
            </p>
        );
    }

    if (!blog) {
        return (
            <main className="empty-state">
                <h2>Story not found</h2>
                <p>{error || "Unable to find this story."}</p>
                <Link to="/">Back to Home</Link>
            </main>
        );
    }

    const authorEmail = blog.author?.email?.toLowerCase();
    const currentUserEmail = user?.email?.toLowerCase();

    const isOwner =
        Boolean(authorEmail && currentUserEmail) &&
        authorEmail === currentUserEmail;

    const isAdmin = user?.role === "admin";

    const canDelete = isOwner || isAdmin;

    return (
        <main className="article-page">

            <Link to="/" className="back-link">
                <ArrowLeft size={17} />
                Back to stories
            </Link>

            <article className="article-content">

                <span className="eyebrow">
                    {blog.category || "GENERAL"}
                </span>

                <h1>{blog.title}</h1>

                <div className="article-meta">

                    <span>
                        <UserCircle size={17} />
                        {blog.author?.name || "BlogSphere Writer"}
                    </span>

                    <span>
                        <Calendar size={17} />
                        {new Date(blog.createdAt).toLocaleDateString(
                            "en-IN",
                            {
                                day: "numeric",
                                month: "long",
                                year: "numeric"
                            }
                        )}
                    </span>

                </div>

                <div className="article-actions">

                    <button
                        type="button"
                        className="copy-blog-btn"
                        onClick={handleCopyLink}
                    >
                        {copied ? (
                            <Check size={18} />
                        ) : (
                            <Copy size={18} />
                        )}

                        {copied ? "Link Copied!" : "Copy Blog Link"}
                    </button>

                    {canDelete && (
                        <button
                            type="button"
                            className="delete-blog-btn"
                            onClick={handleDeleteBlog}
                            disabled={deleting}
                        >
                            <Trash2 size={17} />

                            {deleting
                                ? "Deleting..."
                                : "Delete Post"}
                        </button>
                    )}

                </div>

                {blog.image && (
                    <img
                        className="article-image"
                        src={blog.image}
                        alt={blog.title}
                    />
                )}

                <div className="article-body">
                    {blog.content.split("\n").map(
                        (paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        )
                    )}
                </div>

            </article>

            <CommentSection blogId={id} />

        </main>
    );
}

export default BlogDetails;
