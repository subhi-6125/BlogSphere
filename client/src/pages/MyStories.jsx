
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, PenLine, Trash2 } from "lucide-react";
import API from "../services/api";
import BlogCard from "../components/BlogCard";
import { useAuth } from "../context/AuthContext";

function MyStories() {
    const { user } = useAuth();

    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMyStories = async () => {
            try {
                const response = await API.get("/blogs");
                const allBlogs = response.data.blogs || [];

                const myBlogs = allBlogs.filter(
                    blog =>
                        blog.author?.email?.toLowerCase() ===
                        user?.email?.toLowerCase()
                );

                setBlogs(myBlogs);
            } catch (err) {
                setError("Unable to load your stories.");
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchMyStories();
        } else {
            setLoading(false);
        }
    }, [user]);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this story?")) {
            return;
        }

        try {
            await API.delete(`/blogs/${id}`);
            setBlogs(previous => previous.filter(blog => blog._id !== id));
        } catch (err) {
            alert(err.response?.data?.message || "Unable to delete story.");
        }
    };

    if (loading) {
        return <p className="loading-message">Loading your stories...</p>;
    }

    return (
        <main className="stories-page">
            <section className="stories-header">
                <span className="eyebrow">YOUR CREATIVE SPACE</span>
                <h1>My Stories</h1>
                <p>Every story you create has a place here.</p>
            </section>

            {error && <p className="auth-error">{error}</p>}

            {!error && blogs.length > 0 && (
                <>
                    <p className="stories-count">
                        {blogs.length} {blogs.length === 1 ? "Story" : "Stories"}
                    </p>

                    <div className="blog-grid">
                        {blogs.map(blog => (
                            <div className="my-story-item" key={blog._id}>
                                <BlogCard blog={blog} />

                                <div className="my-story-actions">
                                    <Link
                                        to={`/edit-blog/${blog._id}`}
                                        className="edit-story-link"
                                    >
                                        <PenLine size={16} />
                                        Edit Post
                                    </Link>

                                    <button
                                        type="button"
                                        className="delete-story-btn"
                                        onClick={() => handleDelete(blog._id)}
                                    >
                                        <Trash2 size={16} />
                                        Delete Post
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {!error && blogs.length === 0 && (
                <section className="stories-empty">
                    <BookOpen size={42} />
                    <h2>Your story collection awaits.</h2>
                    <p>You haven't published any stories yet.</p>

                    <Link to="/create" className="write-btn">
                        <PenLine size={16} />
                        Write Your First Story
                    </Link>
                </section>
            )}
        </main>
    );
}

export default MyStories;
