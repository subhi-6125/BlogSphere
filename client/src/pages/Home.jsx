
import { useEffect, useState } from "react";
import {
    ArrowRight,
    Feather,
    Search,
    Image as ImageIcon
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import API from "../services/api";
import BlogCard from "../components/BlogCard";

function Home() {
    const [blogs, setBlogs] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();

    const selectedCategory = searchParams.get("category") || "All";

    const categoryOptions = [
        "All",
        "Travel",
        "Business",
        "Friends",
        "Lifestyle",
        "Technology",
        "Education",
        "Food",
        "Fashion",
        "Entertainment"
    ];

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await API.get("/blogs");
                setBlogs(response.data.blogs || []);
            } catch (error) {
                console.error("Unable to load blogs", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    const handleCategory = (item) => {
        if (item === "All") {
            setSearchParams({});
        } else {
            setSearchParams({ category: item });
        }
    };

    const filteredBlogs = blogs.filter(blog => {
        const title = (blog.title || "").toLowerCase();
        const content = (blog.content || "").toLowerCase();
        const blogCategory = (blog.category || "General").toLowerCase();
        const searchTerm = search.toLowerCase();

        const matchesSearch =
            title.includes(searchTerm) ||
            content.includes(searchTerm);

        const matchesCategory =
            selectedCategory === "All" ||
            blogCategory === selectedCategory.toLowerCase();

        return matchesSearch && matchesCategory;
    });

    const featured = blogs[0];

    return (
        <main>
            <section className="hero-section">
                <div className="hero-inner">
                    <span className="eyebrow">
                        <Feather size={15} /> THE ART OF STORYTELLING
                    </span>

                    <h1>
                        Ideas worth <span>reading.</span><br />
                        Stories worth <span>sharing.</span>
                    </h1>

                    <p>
                        A thoughtful space for curious minds, creative voices,
                        and stories that stay with you.
                    </p>

                    <a href="#stories" className="hero-button">
                        Explore Stories <ArrowRight size={18} />
                    </a>

                    <div className="hero-decoration">B.</div>
                </div>
            </section>

            {featured && (
                <section className="featured-section">
                    <div className="featured-image">
                        <Link to={`/blog/${featured._id}`}>
                            {featured.image ? (
                                <img
                                    src={featured.image}
                                    alt={featured.title}
                                />
                            ) : (
                                <div className="featured-no-image">
                                    <ImageIcon size={48} />
                                    <span>No cover image</span>
                                </div>
                            )}
                        </Link>
                    </div>

                    <div className="featured-content">
                        <span className="eyebrow">EDITOR'S PICK</span>

                        <span className="featured-category">
                            {featured.category}
                        </span>

                        <h2>{featured.title}</h2>

                        <p>
                            {(featured.content || "").slice(0, 180)}
                            {featured.content?.length > 180 ? "..." : ""}
                        </p>

                        <Link
                            to={`/blog/${featured._id}`}
                            className="read-more"
                        >
                            Discover the story <ArrowRight size={17} />
                        </Link>
                    </div>
                </section>
            )}

            <section className="stories-section" id="stories">
                <div className="stories-heading">
                    <div>
                        <span className="eyebrow">THE JOURNAL</span>
                        <h2>Explore <span>Stories</span></h2>
                    </div>

                    <div className="story-count">
                        {filteredBlogs.length.toString().padStart(2, "0")} STORIES
                    </div>
                </div>

                <div className="story-toolbar">
                    <div className="category-list">
                        {categoryOptions.map(item => (
                            <button
                                key={item}
                                className={
                                    selectedCategory.toLowerCase() === item.toLowerCase()
                                        ? "category-btn active"
                                        : "category-btn"
                                }
                                onClick={() => handleCategory(item)}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    <div className="search-box">
                        <Search size={17} />

                        <input
                            type="text"
                            placeholder="Find a story..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {loading ? (
                    <p className="loading-message">
                        Curating stories for you...
                    </p>
                ) : filteredBlogs.length > 0 ? (
                    <div className="blog-grid">
                        {filteredBlogs.map(blog => (
                            <BlogCard key={blog._id} blog={blog} />
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <Feather size={32} />
                        <h3>No stories found</h3>
                        <p>
                            No stories in this category yet.
                            Be the first to share one!
                        </p>

                        <button
                            className="category-btn"
                            onClick={() => handleCategory("All")}
                        >
                            View all stories
                        </button>
                    </div>
                )}
            </section>

            <section className="about-section" id="about">
                <span className="eyebrow">OUR PHILOSOPHY</span>

                <h2>
                    Every story begins with <span>a thought.</span>
                </h2>

                <p>
                    BlogSphere brings ideas and people together through
                    meaningful stories and genuine conversations.
                </p>
            </section>
        </main>
    );
}

export default Home;
