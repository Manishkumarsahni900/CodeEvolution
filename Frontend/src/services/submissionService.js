
import axios from "axios";

const API_URL = "http://localhost:8000/api/submissions";

export const runCode = async (submissionData) => {
    const token = localStorage.getItem("token");

    const response = await axios.post(
        `${API_URL}/run`,
        submissionData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

export const submitCode = async (submissionData) => {
    const token = localStorage.getItem("token");
    const response = await axios.post(
        `${API_URL}/submit`,
        submissionData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

export const getMySubmissions = async () => {
    const token = localStorage.getItem("token");

    const response = await axios.get(
        `${API_URL}/my-submissions`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};
