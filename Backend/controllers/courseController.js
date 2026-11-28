const Course = require("../models/Course");
const mongoose = require("mongoose");

// Create Course
const createCourse = async (req, res) => {
    try {
        const { title, description, language, level, thumbnail } = req.body;
        if (typeof title !== "string" || !title.trim() ||
            typeof description !== "string" ||
            !description.trim() ||
            typeof language !== "string" ||
            !language.trim()
        ) {
            return res.status(400).json({
                message: "Title, description and language are required."
            });
        }
        if (!["Java", "C", "C++", "Python", "JavaScript"].includes(language)) {
            return res.status(400).json({
                message: "Invalid programming language."
            });
        }
        if (level !== undefined &&
            !["Beginner", "Intermediate", "Advanced"].includes(level)
        ) {
            return res.status(400).json({
                message: "Invalid course level."
            });
        }
        if (thumbnail !== undefined && typeof thumbnail !== "string") {
            return res.status(400).json({
                message: "Thumbnail must be a string."
            });
        }
        // Create new course
        const course = await Course.create({
            title,
            description,
            language,
            level,
            thumbnail,
            createdBy: req.user.id
        });
        res.status(201).json({
            message: "Course created successfully!",
            course
        });
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Get All Courses
const getCourses = async (req, res) => {
    try {
        const courses = await Course.find()
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Courses fetched successfully!",
            totalCourses: courses.length,
            courses
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Get Single Course
const getCourseById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Course ID."
            });
        }
        const course = await Course.findById(req.params.id)
            .populate("createdBy", "name email");

        if (!course) {
            return res.status(404).json({
                message: "Course not found."
            });
        }

        res.status(200).json({
            message: "Course fetched successfully!",
            course
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Update Course
const updateCourse = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Course ID."
            });
        }
        const allowedFields = [
            "title",
            "description",
            "language",
            "level",
            "thumbnail"
        ];

        const invalidFields = Object.keys(req.body).filter(
            (field) => !allowedFields.includes(field)
        );

        if (invalidFields.length > 0) {
            return res.status(400).json({
                message: "Invalid fields provided.",
                invalidFields
            });
        }

        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: "At least one field is required to update."
            });
        }
        const { title, description, language, level } = req.body;

        if (title !== undefined && (typeof title !== "string" || !title.trim())) {
            return res.status(400).json({
                message: "Title cannot be empty."
            });
        }

        if (description !== undefined && (typeof description !== "string" || !description.trim())) {
            return res.status(400).json({
                message: "Description cannot be empty."
            });
        }

        if (language !== undefined && !["Java", "C", "C++", "Python", "JavaScript"].includes(language)
        ) {
            return res.status(400).json({
                message: "Invalid programming language."
            });
        }

        if (
            level !== undefined &&
            !["Beginner", "Intermediate", "Advanced"].includes(level)
        ) {
            return res.status(400).json({
                message: "Invalid course level."
            });
        }
        if (
            req.body.thumbnail !== undefined &&
            typeof req.body.thumbnail !== "string"
        ) {
            return res.status(400).json({
                message: "Thumbnail must be a string."
            });
        }
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );
        if (!course) {
            return res.status(404).json({
                message: "Course not found."
            });
        }
        res.status(200).json({
            message: "Course updated successfully!",
            course
        });
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Delete Course
const deleteCourse = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Course ID."
            });
        }
        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found."
            });
        }

        res.status(200).json({
            message: "Course deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

module.exports = { 
    createCourse, 
    getCourses,
    getCourseById,
    updateCourse,
    deleteCourse
};