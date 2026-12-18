const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    topic: {
        type: String,
        required: true
    },

    difficulty: {
        type: String,
        enum: ["Easy", "Medium", "Hard"],
        default: "Easy"
    },
     // Question Type
    type: {
        type: String,
        enum: ["Coding", "MCQ"],
        default: "Coding"
    },
    // MCQ Options
    options: [{
        type: String
    }],
    // Correct Answer (Backend Only)
    correctAnswer: {
        type: String
    },
    constraints: [{
        type: String
    }],

    examples: [{
        input: String,
        output: String,
        explanation: String
    }],
    // Starter Code for Different Languages
    starterCode: {
        Java: {
            type: String,
            default: ""
        },
        Python: {
            type: String,
            default: ""
        },
        "C++": {
            type: String,
            default: ""
        },
        C: {
            type: String,
            default: ""
        }
    },

    testCases: [{
        input: String,
        expectedOutput: String,
        isHidden: {
            type: Boolean,
            default: true
        }
    }],

    points: {
        type: Number,
        default: 10,
        min: [1, "Points must be at least 1."]
    }

}, { timestamps: true });

const Question = mongoose.model("Question", questionSchema);

module.exports = Question;