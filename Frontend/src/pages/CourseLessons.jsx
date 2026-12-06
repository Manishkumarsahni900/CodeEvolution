
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function CourseLessons() {
    const { courseId } = useParams();
    const navigate = useNavigate();

    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchLessons = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:8000/api/lessons/course/${courseId}`
                );

                setLessons(response.data.lessons);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to fetch lessons!"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchLessons();
    }, [courseId]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#202124]">
                <p className="text-orange-400 text-lg font-medium">
                    Loading lessons...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#202124] px-5">
                <p className="text-red-400 text-lg">{error}</p>
                <button
                    onClick={() => navigate("/")}
                    className="mt-5 text-orange-400 hover:text-orange-300"
                >
                    ← Back to Home
                </button>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#202124] px-5 py-12 sm:px-8">

            <div className="max-w-7xl mx-auto">

                {/* Page Heading */}
                <div className="mb-10">
                    <button
                        onClick={() => navigate("/#courses")}
                        className="text-sm text-gray-400 hover:text-orange-400 transition-colors mb-6"
                    >
                        ← Back to Courses
                    </button>

                    <p className="text-orange-400 text-sm font-semibold tracking-wider uppercase">
                        Your Learning Path
                    </p>

                    <h1 className="text-3xl sm:text-4xl font-bold text-white mt-3">
                        Course Lessons
                    </h1>

                    <p className="text-gray-400 mt-3 max-w-2xl leading-relaxed">
                        Learn step by step, understand important concepts
                        and build your programming skills with practical examples.
                    </p>

                    <div className="mt-6 flex items-center gap-3 text-sm text-gray-400">
                        <span className="bg-[#2B2B2B] border border-gray-700 px-4 py-2 rounded-lg">
                            {lessons.length} Lessons
                        </span>
                        <span className="bg-[#2B2B2B] border border-gray-700 px-4 py-2 rounded-lg">
                            Self Paced Learning
                        </span>
                    </div>
                </div>

                {/* Lessons */}
                {lessons.length === 0 ? (
                    <div className="bg-[#2B2B2B] border border-gray-700 rounded-xl p-10 text-center">
                        <h2 className="text-xl font-semibold text-white">
                            No Lessons Available
                        </h2>
                        <p className="text-gray-400 mt-3">
                            Lessons for this course will be added soon.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="mb-6">
                            <h2 className="text-xl font-bold text-white">
                                All Lessons
                            </h2>
                            <p className="text-gray-400 text-sm mt-2">
                                Select a lesson to start learning.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                            {lessons.map((lesson) => (
                                <div
                                    key={lesson._id}
                                    onClick={() => navigate(`/lessons/${lesson._id}`)}
                                    className="group bg-[#2B2B2B] border border-gray-700 rounded-xl p-6 cursor-pointer hover:border-orange-500 hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="flex items-center justify-between mb-5">
                                        <span className="text-orange-400 text-sm font-semibold">
                                            LESSON {lesson.order}
                                        </span>

                                        <span className="w-10 h-10 rounded-lg bg-orange-500/10 text-orange-400 flex items-center justify-center font-bold">
                                            {String(lesson.order).padStart(2, "0")}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                                        {lesson.title}
                                    </h3>

                                    <p className="text-gray-400 text-sm mt-3 leading-relaxed line-clamp-3">
                                        {lesson.description}
                                    </p>

                                    <div className="border-t border-gray-700 mt-6 pt-5 flex items-center justify-between">
                                        <span className="text-sm font-semibold text-orange-400">
                                            Start Learning
                                        </span>

                                        <span className="text-orange-400 group-hover:translate-x-1 transition-transform">
                                            →
                                        </span>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </>
                )}

            </div>
        </main>
    );
}

export default CourseLessons;
