
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Feather,
    Send,
    ImagePlus,
    X,
    UploadCloud
} from "lucide-react";
import API from "../services/api";

function CreateBlog() {
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("Travel");
    const [image, setImage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const categories = [
        "Travel",
        "Business",
        "Friends",
        "Lifestyle",
        "Technology",
        "Education",
        "Food",
        "Fashion",
        "Entertainment",
        "Creativity",
        "General"
    ];

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image.");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError("Image size must be below 2 MB.");
            e.target.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onloadend = () => {
            setImage(reader.result);
            setError("");
        };

        reader.onerror = () => {
            setError("Unable to read this image.");
        };

        reader.readAsDataURL(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);

            const response = await API.post("/blogs", {
                title,
                content,
                category,
                image
            });

            navigate(`/blog/${response.data.blog._id}`);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to publish your story."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="editor-page">
            <div className="editor-header">
                <span className="eyebrow">
                    <Feather size={15} /> YOUR CREATIVE SPACE
                </span>

                <h1>Write your <span>story.</span></h1>

                <p>
                    Every great idea deserves to be shared.
                    Give your thoughts a beautiful home.
                </p>
            </div>

            <form className="editor-form" onSubmit={handleSubmit}>
                {error && (
                    <div className="auth-error">{error}</div>
                )}

                <label>Story Title</label>

                <input
                    className="editor-title"
                    type="text"
                    placeholder="Give your story a memorable title..."
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                />

                <label>Choose Your Category</label>

                <select
                    className="editor-category"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                >
                    {categories.map(item => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>

                <label>Story Cover Image</label>

                <div className="image-upload-area">
                    {image ? (
                        <div className="image-preview">
                            <img src={image} alt="Story cover preview" />

                            <button
                                type="button"
                                className="remove-image-btn"
                                onClick={() => setImage("")}
                                aria-label="Remove image"
                            >
                                <X size={18} />
                            </button>
                        </div>
                    ) : (
                        <label className="image-upload-label">
                            <UploadCloud size={35} />
                            <strong>Upload your cover image</strong>
                            <span>JPG, PNG or WEBP · Maximum 2 MB</span>
                            <span className="upload-browse">
                                <ImagePlus size={16} />
                                Choose Image
                            </span>

                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImageChange}
                                hidden
                            />
                        </label>
                    )}
                </div>

                <label>Your Story</label>

                <textarea
                    className="editor-content"
                    placeholder="Begin with an idea. Let your words take the reader somewhere..."
                    value={content}
                    onChange={e => setContent(e.target.value)}
                    rows="14"
                    required
                />

                <div className="editor-footer">
                    <span>{content.length} characters</span>

                    <button type="submit" disabled={loading}>
                        {loading ? "Publishing..." : "Publish Story"}
                        <Send size={17} />
                    </button>
                </div>
            </form>
        </main>
    );
}

export default CreateBlog;
