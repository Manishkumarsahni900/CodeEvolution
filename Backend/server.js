const connectDB = require("./config/db");
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const courseRoutes = require("./routes/courseRoutes");
const lessonRoutes = require("./routes/lessonRoutes");
const questionRoutes = require("./routes/questionRoutes");
const testRoutes = require("./routes/testRoutes");
const progressRoutes = require("./routes/progressRoutes");
const submissionRoutes = require("./routes/submissionRoutes");
require("dotenv").config();

const app = express();

//middleware
app.use(cors());
app.use(express.json());

// Auth Routes
app.use("/api/auth", authRoutes);
// User Routes
app.use("/api/users", userRoutes);
// Admin Routes
app.use("/api/admin", adminRoutes);
// Course Routes
app.use("/api/courses", courseRoutes);
// Lesson Routes
app.use("/api/lessons", lessonRoutes);
// Question Routes
app.use("/api/questions", questionRoutes);
// Progress Routes
app.use("/api/progress", progressRoutes);
// Test Routes
app.use("/api/tests", testRoutes);
// Submission Routes
app.use("/api/submissions", submissionRoutes);
// Test Route
app.get("/", (req, res) => {
    res.send("Server is running");
});
// Handle Undefined Routes
app.use((req, res) => {
    res.status(404).json({
        message: `Route not found: ${req.method} ${req.originalUrl}`
    });
});
// Global Error Handler
app.use((error, req, res, next) => {
    // Invalid JSON
    if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
        return res.status(400).json({
            message: "Invalid JSON format."
        });
    }
    // MongoDB Duplicate Key
    if (error.code === 11000) {
        return res.status(409).json({
            message: "Duplicate value already exists."
        });
    }
    // MongoDB Validation Error
    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: error.message
        });
    }
    // MongoDB Invalid ObjectId
    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Invalid ID format."
        });
    }
    console.error(error);
    return res.status(500).json({
        message: "Internal Server Error."
    });
});
//server
const PORT = process.env.PORT;

connectDB();
app.listen(PORT, () =>{
    console.log(`Server running on port ${PORT}`);
})