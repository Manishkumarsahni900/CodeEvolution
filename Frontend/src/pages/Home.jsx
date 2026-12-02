import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/Langorith.png";
import { getCourses } from "../services/courseService";

function Home() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const data = await getCourses();
                setCourses(data.courses);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load courses!"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, []);

    return (
        <main className="w-full">
            {/* Hero Section */}
            <section className="hero-section">
                <img
                    src={heroImage}
                    alt="Langorith Programming Illustration"
                    className="hero-image"
                />
                <div className="hero-content">
                    <div className="hero-text">

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                            Learn. Practice. Track Your Progress.
                        </h1>

                        <p className="text-gray-200 text-sm sm:text-base mt-5">
                            Explore programming languages, master coding concepts,
                            solve problems and track your learning journey.
                        </p>

                        <div className="hero-buttons flex flex-wrap justify-start items-center text-center  gap-4">
                            <Link
                                to="/courses"
                                className="btn1 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                            >
                                Explore Courses
                            </Link>

                            <Link
                                to="/login"
                                className="btn2 border border-white text-white hover:bg-white hover:text-black font-semibold px-6 py-3 rounded-lg transition-colors"
                            >
                                Track My Progress
                            </Link>
                        </div>

                    </div>
                </div>
            </section>
            {/* Programming Courses */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="mb-10 text-center">
                    <p className="text-orange-400 text-sm font-semibold tracking-widest uppercase">
                        Start Your Journey
                    </p>

                    <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                        Explore Programming Languages
                    </h2>

                    <p className="text-gray-400 mt-3 max-w-2xl">
                        Choose a language and start learning programming
                        from the basics to advanced concepts.
                    </p>
                </div>

                {loading && (
                    <p className="text-gray-400">Loading courses...</p>
                )}

                {error && (
                    <p className="text-red-400">{error}</p>
                )}

                {!loading && !error && courses.length === 0 && (
                    <p className="text-gray-400">
                        No courses available yet.
                    </p>
                )}

                {!loading && !error && courses.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course) => (
                            <div
                                key={course._id}
                                className="group bg-[#2B2B2B] border border-gray-700 rounded-2xl p-6 hover:border-orange-500 transition-all duration-300"
                            >
                                <div className="w-14 h-14 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center mb-5">
                                    <span className="text-orange-400 text-xl font-bold">
                                        {course.language?.charAt(0)}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                                    {course.title}
                                </h3>

                                <p className="text-gray-400 text-sm mt-3 min-h-12">
                                    {course.description}
                                </p>

                                <div className="flex items-center gap-3 mt-5">
                                    <span className="text-xs text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full">
                                        {course.language}
                                    </span>

                                    <span className="text-xs text-gray-400 bg-gray-700 px-3 py-1 rounded-full">
                                        {course.level}
                                    </span>
                                </div>

                                <Link
                                    to="/courses"
                                    className="inline-block mt-6 text-orange-400 font-semibold text-sm hover:text-orange-300 transition-colors"
                                >
                                    Explore Course →
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

export default Home;
