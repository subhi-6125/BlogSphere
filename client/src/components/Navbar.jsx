
import { Link, useNavigate } from "react-router-dom";
import {
    PenLine,
    UserCircle,
    LogOut,
    Compass,
    ChevronDown,
    Menu,
    BookOpen
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const categories = [
        "Travel",
        "Business",
        "Friends",
        "Lifestyle",
        "Technology",
        "Education",
        "Food",
        "Fashion"
    ];

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <header className="navbar">
            <div className="nav-inner">

                <Link to="/" className="brand">
                    <span className="brand-icon">B.</span>
                    <span>
                        Blog<span className="brand-light">Sphere</span>
                    </span>
                </Link>

                <nav className="nav-links">
                    <Link to="/">Home</Link>

                    <div className="nav-dropdown">
                        <button className="nav-dropdown-btn">
                            <Compass size={17} />
                            Explore
                            <ChevronDown size={15} />
                        </button>

                        <div className="dropdown-menu">
                            {categories.map((category) => (
                                <Link
                                    key={category}
                                    to={`/?category=${encodeURIComponent(category)}`}
                                >
                                    {category}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <a href="/#about">About</a>
                </nav>

                <div className="nav-actions">
                    {user ? (
                        <>
                            <Link to="/my-stories" className="login-link">
                                <BookOpen size={16} />
                                My Stories
                            </Link>

                            <Link to="/create" className="write-btn">
                                <PenLine size={16} />
                                Write a Story
                            </Link>

                            <span className="nav-user">
                                <UserCircle size={18} />
                                {user.name}
                            </span>

                            <button
                                className="logout-btn"
                                onClick={handleLogout}
                                title="Logout"
                            >
                                <LogOut size={17} />
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="login-link">
                                Sign in
                            </Link>

                            <Link to="/register" className="join-btn">
                                Get Started
                            </Link>
                        </>
                    )}
                </div>

            </div>
        </header>
    );
}

export default Navbar;
