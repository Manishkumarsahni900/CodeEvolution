
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./CourseLessons.css";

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

                setLessons(response.data.lessons || []);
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
            <main className="course-lessons-page">
                <div className="course-lessons-status">
                    <div className="course-lessons-loader"></div>
                    <p>Loading lessons...</p>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="course-lessons-page">
                <div className="course-lessons-status">
                    <p className="course-lessons-error">{error}</p>
                    <button
                        className="course-back-button"
                        onClick={() => navigate("/#courses")}
                    >
                        ← Back to Courses
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="course-lessons-page">
            <div className="course-lessons-container">

                <button
                    className="course-back-button"
                    onClick={() => navigate("/#courses")}
                >
                    <span>←</span> Back to Courses
                </button>

                <section className="course-lessons-header">
                    <div className="course-lessons-label">
                        YOUR LEARNING PATH
                    </div>

                    <h1>Course Lessons</h1>

                    <p>
                        Learn step by step, understand important concepts
                        and build your programming skills with practical examples.
                    </p>

                    <div className="course-lessons-info">
                        <span>
                            <strong>{lessons.length}</strong>
                            {lessons.length === 1 ? " Lesson" : " Lessons"}
                        </span>

                        <span>Self Paced Learning</span>
                    </div>
                </section>

                <section className="course-lessons-content">
                    <div className="course-lessons-section-heading">
                        <div>
                            <h2>All Lessons</h2>
                            <p>Select a lesson and start learning.</p>
                        </div>
                    </div>

                    {lessons.length === 0 ? (
                        <div className="course-lessons-empty">
                            <h3>No Lessons Available</h3>
                            <p>
                                Lessons for this course will be added soon.
                            </p>
                        </div>
                    ) : (
                        <div className="course-lessons-grid">
                            {lessons.map((lesson) => (
                                <article
                                    key={lesson._id}
                                    className="course-lesson-card"
                                    onClick={() =>
                                        navigate(`/lessons/${lesson._id}`)
                                    }
                                >
                                    <div className="course-lesson-card-top">
                                        <span className="course-lesson-number">
                                            LESSON {lesson.order}
                                        </span>

                                        <span className="course-lesson-badge">
                                            {String(lesson.order).padStart(2, "0")}
                                        </span>
                                    </div>

                                    <h3>{lesson.title}</h3>

                                    <p className="course-lesson-description">
                                        {lesson.description}
                                    </p>

                                    <div className="course-lesson-footer">
                                        <span>Start Learning</span>
                                        <span className="course-lesson-arrow">
                                            →
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}

export default CourseLessons;
