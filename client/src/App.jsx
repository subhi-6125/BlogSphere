
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateBlog from "./pages/CreateBlog";
import BlogDetails from "./pages/BlogDetails";
import MyStories from "./pages/MyStories";
import EditBlog from "./pages/EditBlog";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <div className="app-wrapper">
                    <Navbar />

                    <Routes>
                        <Route
                            path="/"
                            element={
                                <>
                                    <Home />
                                    <Footer />
                                </>
                            }
                        />

                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/create" element={<CreateBlog />} />
                        <Route path="/blog/:id" element={<BlogDetails />} />
                        <Route path="/my-stories" element={<MyStories />} />
                        <Route path="/edit-blog/:id" element={<EditBlog />} />
                    </Routes>
                </div>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
