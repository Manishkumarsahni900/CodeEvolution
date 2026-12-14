
import axios from "axios";

const API_URL = "http://localhost:8000/api/questions";

// Get all questions (Public API)
export const getQuestions = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Get single question by ID (Public API)
export const getQuestionById = async (questionId) => {
    const response = await axios.get(`${API_URL}/${questionId}`);
    return response.data;
};
