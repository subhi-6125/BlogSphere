
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// ROUTES
const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");
const commentRoutes = require("./routes/commentRoutes");

// AUTH API
app.use("/api/auth", authRoutes);

// BLOG API
app.use("/api/blogs", blogRoutes);

// COMMENT API
app.use("/api/comments", commentRoutes);

// HOME ROUTE
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "BlogSphere API is running successfully!"
    });
});

// SERVER AND DATABASE CONNECTION
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`BlogSphere Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });
