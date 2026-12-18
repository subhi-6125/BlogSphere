
import { Link } from "react-router-dom";
import { Image } from "lucide-react";

function BlogCard({ blog }) {
    return (
        <article className="blog-card">
            <Link to={`/blog/${blog._id}`} className="blog-card-link">
                <div className="blog-card-image">
                    {blog.image ? (
                        <img src={blog.image} alt={blog.title} />
                    ) : (
                        <div className="blog-image-placeholder">
                            <Image size={35} />
                            <span>No cover image</span>
                        </div>
                    )}
                </div>

                <div className="blog-card-content">
                    <span className="blog-category">
                        {blog.category}
                    </span>

                    <h2>{blog.title}</h2>

                    <p>
                        {blog.content?.slice(0, 120)}
                        {blog.content?.length > 120 ? "..." : ""}
                    </p>

                    <span className="blog-author">
                        By {blog.author?.name || "Unknown"}
                    </span>
                </div>
            </Link>
        </article>
    );
}

export default BlogCard;
