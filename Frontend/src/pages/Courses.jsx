import { useState, useEffect } from "react";
import { getCourses } from "../services/courseService";
import { useNavigate } from "react-router-dom";

function Courses() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const data = await getCourses();
                setCourses(data.courses);
            } catch (error) {
                setError(
                    error.response?.data?.message || "Failed to fetch courses!"
                );
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-orange-500 text-lg">
                    Loading courses...
                </p>
            </div>
        );
    }
    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-red-500 text-lg">
                    {error}
                </p>
            </div>
        );
    }
    return (
        <div className="min-h-screen px-5 py-10 sm:px-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-white">
                    Explore Courses
                </h1>
                <p className="mt-3 text-gray-400">
                    Choose a programming language and start learning.
                </p>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                    <div
                        key={course._id}
                        onClick={() => navigate(`/courses/${course._id}`)}
                        className="bg-[#2B2B2B] p-6 rounded-xl border border-gray-700"
                    >
                        <h2 className="text-xl font-bold text-white">
                            {course.title}
                        </h2>
                        <p className="mt-3 text-gray-400">
                            {course.description}
                        </p>
                        <div className="mt-4 flex justify-between text-sm">
                            <span className="text-orange-400">
                                {course.language}
                            </span>
                            <span className="text-gray-400">
                                {course.level}
                            </span>
                        </div>
                    </div>
                ))}
                </div>
            </div>
        </div>
    );
}

export default Courses;