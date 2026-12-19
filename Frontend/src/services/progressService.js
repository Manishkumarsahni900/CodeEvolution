import axios from "axios";

const API_URL = "http://localhost:8000/api/progress";

// Get logged-in student's progress
export const getMyProgress = async () => {
    const token = localStorage.getItem("token");

    const response = await axios.get(API_URL, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};