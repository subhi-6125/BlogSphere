
import { Link } from "react-router-dom";
import { Feather, ArrowUpRight } from "lucide-react";

function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-main">
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        <Feather size={23} /> BlogSphere.
                    </Link>
                    <p>A home for thoughtful ideas, meaningful stories, and creative voices.</p>
                </div>

                <div className="footer-links">
                    <h4>EXPLORE</h4>
                    <Link to="/">Home</Link>
                    <Link to="/#stories">Stories</Link>
                    <Link to="/#about">About Us</Link>
                </div>

                <div className="footer-links">
                    <h4>CREATE</h4>
                    <Link to="/register">Join Community</Link>
                    <Link to="/login">Sign In</Link>
                    <Link to="/create">Write a Story</Link>
                </div>

                <div className="footer-note">
                    <span className="eyebrow">YOUR VOICE MATTERS</span>
                    <h3>Have a story<br />worth sharing?</h3>
                    <Link to="/create" className="footer-cta">
                        Start Writing <ArrowUpRight size={17} />
                    </Link>
                </div>
            </div>

            <div className="footer-bottom">
                <span>&copy; {new Date().getFullYear()} BlogSphere. All rights reserved.</span>
                <span>Made for the love of stories.</span>
            </div>
        </footer>
    );
}

export default Footer;
