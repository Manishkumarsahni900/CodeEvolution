import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/Langorith.png";
import { getCourses } from "../services/courseService";
import "./Home.css";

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
    const languageLogos = {
        Java: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
        C: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg",
        "C++": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
        Python: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
        JavaScript: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
    };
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
                                to="/#courses"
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
            <section className="courses-section" id="courses">
                <div className="courses-heading">
                    <p className="courses-subtitle">
                        Start Your Journey
                    </p>

                    <h2 className="courses-title">
                        Explore Programming Languages
                    </h2>

                    <p className="courses-intro-description">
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
                            <div className="course-card" key={course._id}>
                                <div className="course-icon">
                                    {languageLogos[course.language] ? (
                                        <img
                                            src={languageLogos[course.language]}
                                            alt={`${course.language} Logo`}
                                            width="42"
                                            height="42"
                                        />
                                    ) : (
                                        <span>{course.language?.charAt(0)}</span>
                                    )}
                                </div>
                                <h3 className="course-title">
                                    {course.title}
                                </h3>
                                <p className="course-description">
                                    {course.description}
                                </p>
                                <div className="course-details">
                                    <span className="course-language">
                                        {course.language}
                                    </span>
                                    <span className="course-level">
                                        {course.level}
                                    </span>
                                </div>
                                <Link to={`/courses/${course._id}`} className="course-link">
                                    Explore Course <span>→</span>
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
