const mongoose = require("mongoose");
const Question = require("../models/Question");

// Create Question
const createQuestion = async (req, res) => {
    try {
        const {
            title,
            description,
            topic,
            difficulty,
            type,
            constraints,
            examples,
            testCases,
            points,
            starterCode
        } = req.body;

        // Check required fields
        if (
            typeof title !== "string" || !title.trim() ||
            typeof description !== "string" || !description.trim() ||
            typeof topic !== "string" || !topic.trim()
        ) {
            return res.status(400).json({
                message: "Title, description and topic are required."
            });
        }
        if (difficulty !== undefined && !["Easy", "Medium", "Hard"].includes(difficulty)) {
            return res.status(400).json({
                message: "Invalid difficulty."
            });
        }
        if (type !== undefined && !["Coding", "MCQ"].includes(type)) {
            return res.status(400).json({
                message: "Invalid question type."
            });
        }

        if (points !== undefined && (
            typeof points !== "number" ||
            !Number.isInteger(points) ||
            points < 1
        )) {
            return res.status(400).json({
                message: "Points must be a positive integer."
            });
        }

        if (constraints !== undefined && (
            !Array.isArray(constraints) ||
            !constraints.every(item => typeof item === "string")
        )) {
            return res.status(400).json({
                message: "Constraints must be an array of strings."
            });
        }

        if (examples !== undefined && (
            !Array.isArray(examples) ||
            !examples.every(item =>
                item &&
                typeof item.input === "string" &&
                typeof item.output === "string" &&
                (item.explanation === undefined || typeof item.explanation === "string")
            )
        )) {
            return res.status(400).json({
                message: "Invalid examples format."
            });
        }

        if (testCases !== undefined && (
            !Array.isArray(testCases) ||
            !testCases.every(item =>
                item &&
                typeof item.input === "string" &&
                typeof item.expectedOutput === "string" &&
                (item.isHidden === undefined || typeof item.isHidden === "boolean")
            )
        )) {
            return res.status(400).json({
                message: "Invalid test cases format."
            });
        }
        if (starterCode !== undefined && (
            typeof starterCode !== "object" || starterCode === null || Array.isArray(starterCode) ||
            !Object.keys(starterCode).every(
                language => ["Java", "Python", "C++", "C"].includes(language)
            ) ||
            !Object.values(starterCode).every(
                code => typeof code === "string"
            )
        )) {
            return res.status(400).json({
                message: "Invalid starter code format."
            });
        }
        // Save Question in MongoDB
        const question = await Question.create({
            title,
            description,
            topic,
            difficulty,
            type,
            constraints,
            examples,
            testCases,
            points,
            starterCode
        });

        res.status(201).json({
            message: "Question created successfully!",
            question
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Get All Questions
const getQuestions = async (req, res) => {
    try {
        const questions = await Question.find()
            .select("-testCases -correctAnswer")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Questions fetched successfully!",
            totalQuestions: questions.length,
            questions
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Get Single Question
const getQuestionById = async (req, res) => {
    try {
        //Validate Question id
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Question ID."
            });
        }

        const question = await Question.findById(req.params.id)
            .select("-testCases");

        if (!question) {
            return res.status(404).json({
                message: "Question not found."
            });
        }

        res.status(200).json({
            message: "Question fetched successfully!",
            question
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Update Question
const updateQuestion = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Question ID."
            });
        }
        const allowedFields = [
            "title",
            "description",
            "topic",
            "difficulty",
            "type",
            "options",
            "correctAnswer",
            "constraints",
            "examples",
            "testCases",
            "points",
            "starterCode"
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
            title,
            description,
            topic,
            difficulty,
            type,
            options,
            correctAnswer,
            constraints,
            examples,
            testCases,
            points,
            starterCode
        } = req.body;

        if (title !== undefined && (typeof title !== "string" || !title.trim())) {
            return res.status(400).json({ message: "Title cannot be empty." });
        }

        if (description !== undefined && (typeof description !== "string" || !description.trim())) {
            return res.status(400).json({ message: "Description cannot be empty." });
        }

        if (topic !== undefined && (typeof topic !== "string" || !topic.trim())) {
            return res.status(400).json({ message: "Topic cannot be empty." });
        }

        if (difficulty !== undefined && !["Easy", "Medium", "Hard"].includes(difficulty)) {
            return res.status(400).json({ message: "Invalid difficulty." });
        }

        if (type !== undefined && !["Coding", "MCQ"].includes(type)) {
            return res.status(400).json({ message: "Invalid question type." });
        }

        if (points !== undefined && (
            typeof points !== "number" ||
            !Number.isInteger(points) ||
            points < 1
        )) {
            return res.status(400).json({ message: "Points must be a positive integer." });
        }

        if (options !== undefined && (
            !Array.isArray(options) ||
            !options.every(item => typeof item === "string")
        )) {
            return res.status(400).json({ message: "Options must be an array of strings." });
        }

        if (correctAnswer !== undefined && typeof correctAnswer !== "string") {
            return res.status(400).json({ message: "Correct answer must be a string." });
        }

        if (constraints !== undefined && (
            !Array.isArray(constraints) ||
            !constraints.every(item => typeof item === "string")
        )) {
            return res.status(400).json({ message: "Constraints must be an array of strings." });
        }

        if (examples !== undefined && (
            !Array.isArray(examples) ||
            !examples.every(item =>
                item &&
                typeof item.input === "string" &&
                typeof item.output === "string" &&
                (item.explanation === undefined || typeof item.explanation === "string")
            )
        )) {
            return res.status(400).json({ message: "Invalid examples format." });
        }

        if (testCases !== undefined && (
            !Array.isArray(testCases) ||
            !testCases.every(item =>
                item &&
                typeof item.input === "string" &&
                typeof item.expectedOutput === "string" &&
                (item.isHidden === undefined || typeof item.isHidden === "boolean")
            )
        )) {
            return res.status(400).json({ message: "Invalid test cases format." });
        }
        if (starterCode !== undefined && (
            typeof starterCode !== "object" ||
            starterCode === null ||
            Array.isArray(starterCode) ||
            !Object.keys(starterCode).every(
                language => ["Java", "Python", "C++", "C"].includes(language)
            ) ||
            !Object.values(starterCode).every(
                code => typeof code === "string"
            )
        )) {
            return res.status(400).json({
                message: "Invalid starter code format."
            });
        }
        const question = await Question.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).select("-testCases");

        if (!question) {
            return res.status(404).json({
                message: "Question not found."
            });
        }

        res.status(200).json({
            message: "Question updated successfully!",
            question
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Delete Question
const deleteQuestion = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Question ID."
            });
        }
        const question = await Question.findByIdAndDelete(req.params.id);

        if (!question) {
            return res.status(404).json({
                message: "Question not found."
            });
        }

        res.status(200).json({
            message: "Question deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

module.exports = { 
    createQuestion, 
    getQuestions,
    getQuestionById,
    updateQuestion,
    deleteQuestion
};