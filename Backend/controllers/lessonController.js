const Lesson = require("../models/Lesson");
const mongoose = require("mongoose");

// Create Lesson
const createLesson = async (req, res) => {
    try {
        const {
            course,
            title,
            description,
            content,
            codeExamples,
            practicalImages,
            order
        } = req.body;

        // Check required fields
        if (!course || !title || typeof title !== "string" || !title.trim() ||
            typeof content !== "string" ||
            !content.trim() ||
            order === undefined
        ) {
            return res.status(400).json({
                message: "Course, title, content and order are required."
            });
        }
        if (!mongoose.Types.ObjectId.isValid(course)) {
            return res.status(400).json({
                message: "Invalid Course ID."
            });
        }
        if (typeof order !== "number" || !Number.isInteger(order) || order < 1) {
            return res.status(400).json({
                message: "Order must be a positive integer."
            });
        }
        const courseExists = await mongoose.model("Course").findById(course);
        if (!courseExists) {
            return res.status(404).json({
                message: "Course not found."
            });
        }
        if (description !== undefined && typeof description !== "string") {
            return res.status(400).json({
                message: "Description must be a string."
            });
        }

        if (
            codeExamples !== undefined &&
            (!Array.isArray(codeExamples) ||
                !codeExamples.every(item => typeof item === "string"))
        ) {
            return res.status(400).json({
                message: "Code examples must be an array of strings."
            });
        }
        if (
            practicalImages !== undefined &&
            (!Array.isArray(practicalImages) ||
                !practicalImages.every(item => typeof item === "string"))
        ) {
            return res.status(400).json({
                message: "Practical images must be an array of strings."
            });
        }
        // Create new lesson
        const lesson = await Lesson.create({
            course,
            title,
            description,
            content,
            codeExamples,
            practicalImages,
            order
        });

        res.status(201).json({
            message: "Lesson created successfully!",
            lesson
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Get All Lessons
const getLessons = async (req, res) => {
    try {
        const { courseId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({
                message: "Invalid Course ID."
            });
        }
        const courseExists = await mongoose.model("Course").findById(courseId);
        if (!courseExists) {
            return res.status(404).json({
                message: "Course not found."
            });
        }
        const lessons = await Lesson.find({ course: courseId })
            .populate("course", "title language")
            .sort({ order: 1 });

        res.status(200).json({
            message: "Lessons fetched successfully!",
            totalLessons: lessons.length,
            lessons
        });
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Get Single Lesson
const getLessonById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Lesson ID."
            });
        }
        const lesson = await Lesson.findById(req.params.id)
            .populate("course", "title language");

        if (!lesson) {
            return res.status(404).json({
                message: "Lesson not found."
            });
        }

        res.status(200).json({
            message: "Lesson fetched successfully!",
            lesson
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Update Lesson
const updateLesson = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Lesson ID."
            });
        }

        const allowedFields = [
            "course",
            "title",
            "description",
            "content",
            "codeExamples",
            "practicalImages",
            "order"
        ];

        const invalidFields = Object.keys(req.body).filter(
            field => !allowedFields.includes(field)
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

        const {
            course,
            title,
            description,
            content,
            codeExamples,
            practicalImages,
            order
        } = req.body;

        if (course !== undefined) {
            if (!mongoose.Types.ObjectId.isValid(course)) {
                return res.status(400).json({
                    message: "Invalid Course ID."
                });
            }

            const courseExists = await mongoose.model("Course").findById(course);

            if (!courseExists) {
                return res.status(404).json({
                    message: "Course not found."
                });
            }
        }

        if (title !== undefined && (typeof title !== "string" || !title.trim())) {
            return res.status(400).json({
                message: "Title cannot be empty."
            });
        }

        if (content !== undefined && (typeof content !== "string" || !content.trim())) {
            return res.status(400).json({
                message: "Content cannot be empty."
            });
        }

        if (description !== undefined && typeof description !== "string") {
            return res.status(400).json({
                message: "Description must be a string."
            });
        }

        if (order !== undefined && (
            typeof order !== "number" ||
            !Number.isInteger(order) ||
            order < 1
        )) {
            return res.status(400).json({
                message: "Order must be a positive integer."
            });
        }

        if (
            codeExamples !== undefined &&
            (!Array.isArray(codeExamples) ||
                !codeExamples.every(item => typeof item === "string"))
        ) {
            return res.status(400).json({
                message: "Code examples must be an array of strings."
            });
        }

        if (
            practicalImages !== undefined &&
            (!Array.isArray(practicalImages) ||
                !practicalImages.every(item => typeof item === "string"))
        ) {
            return res.status(400).json({
                message: "Practical images must be an array of strings."
            });
        }
        const lesson = await Lesson.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!lesson) {
            return res.status(404).json({
                message: "Lesson not found."
            });
        }

        res.status(200).json({
            message: "Lesson updated successfully!",
            lesson
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Delete Lesson
const deleteLesson = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Lesson ID."
            });
        }
        const lesson = await Lesson.findByIdAndDelete(req.params.id);

        if (!lesson) {
            return res.status(404).json({
                message: "Lesson not found."
            });
        }

        res.status(200).json({
            message: "Lesson deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

module.exports = { 
    createLesson, 
    getLessons, 
    getLessonById,
    updateLesson,
    deleteLesson
};