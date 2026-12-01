import axios from "axios";

const API_URL = "http://localhost:8000/api/courses";

// Get all courses
export const getCourses = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};