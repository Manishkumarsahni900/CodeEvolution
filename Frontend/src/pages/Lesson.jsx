import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./Lesson.css";

function getSlug(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-");
}

function Lesson() {
    const { lessonId } = useParams();
    const navigate = useNavigate();

    const [lesson, setLesson] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchLesson = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await axios.get(
                    `http://localhost:8000/api/lessons/${lessonId}`
                );

                const lessonData = response.data.lesson;
                setLesson(lessonData);

                const courseId =
                    lessonData.course?._id || lessonData.course;

                if (courseId) {
                    const lessonsResponse = await axios.get(
                        `http://localhost:8000/api/lessons/course/${courseId}`
                    );

                    setLessons(lessonsResponse.data.lessons || []);
                }

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to fetch lesson!"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchLesson();
    }, [lessonId]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-orange-500 text-lg">
                    Loading lesson...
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

    if (!lesson) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-400">
                    Lesson not found.
                </p>
            </div>
        );
    }

    const currentIndex = lessons.findIndex(
        (item) => item._id === lessonId
    );

    const previousLesson =
        currentIndex > 0 ? lessons[currentIndex - 1] : null;

    const nextLesson =
        currentIndex >= 0 && currentIndex < lessons.length - 1
            ? lessons[currentIndex + 1]
            : null;

    const headings = (lesson.content || "")
        .split("\n")
        .filter((line) => /^#{2,3}\s+/.test(line))
        .map((line) => {
            const level = line.match(/^#{2,3}/)[0].length;
            const text = line.replace(/^#{2,3}\s+/, "").trim();

            return {
                text,
                level,
                id: getSlug(text)
            };
        });

    return (
        <div className="lesson-layout">

            {/* Left Sidebar */}

            <aside className="lesson-sidebar">

                <button
                    onClick={() => navigate("/courses")}
                    className="text-orange-400 text-sm mb-6 hover:text-orange-300"
                >
                    ← All Courses
                </button>

                <h3>
                    {lesson.course?.title || "Course Lessons"}
                </h3>

                <div>
                    {lessons.map((item) => (
                        <button
                            key={item._id}
                            onClick={() => navigate(`/lessons/${item._id}`)}
                            className={`lesson-sidebar-link ${
                                item._id === lessonId ? "active" : ""
                            }`}
                        >
                            <span className="lesson-sidebar-number">
                                {String(item.order).padStart(2, "0")}
                            </span>

                            <span>{item.title}</span>
                        </button>
                    ))}
                </div>

            </aside>


            {/* Main Content */}

            <main className="lesson-main">

                <p className="lesson-number">
                    LESSON {lesson.order}
                </p>

                <h1 className="lesson-title">
                    {lesson.title}
                </h1>

                {lesson.description && (
                    <p className="lesson-description">
                        {lesson.description}
                    </p>
                )}

                <hr className="lesson-divider" />

                <article className="lesson-content">

                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                            h1: ({ children }) => (
                                <h1>{children}</h1>
                            ),

                            h2: ({ children }) => (
                                <h2 id={getSlug(String(children))}>
                                    {children}
                                </h2>
                            ),

                            h3: ({ children }) => (
                                <h3 id={getSlug(String(children))}>
                                    {children}
                                </h3>
                            ),

                            p: ({ children }) => (
                                <p>{children}</p>
                            ),

                            ul: ({ children }) => (
                                <ul>{children}</ul>
                            ),

                            ol: ({ children }) => (
                                <ol>{children}</ol>
                            ),

                            li: ({ children }) => (
                                <li>{children}</li>
                            ),

                            blockquote: ({ children }) => (
                                <blockquote>{children}</blockquote>
                            ),

                            pre: ({ children }) => (
                                <pre>{children}</pre>
                            ),

                            code: ({ children, className }) => {
                                const isBlock =
                                    className?.startsWith("language-");

                                return (
                                    <code className={isBlock ? "block-code" : ""}>
                                        {children}
                                    </code>
                                );
                            },

                            table: ({ children }) => (
                                <div className="table-wrapper">
                                    <table>{children}</table>
                                </div>
                            ),

                            th: ({ children }) => (
                                <th>{children}</th>
                            ),

                            td: ({ children }) => (
                                <td>{children}</td>
                            ),

                            hr: () => <hr />
                        }}
                    >
                        {lesson.content}
                    </ReactMarkdown>

                </article>


                {/* Additional Code Examples */}

                {lesson.codeExamples?.length > 0 && (
                    <section className="lesson-examples">

                        <h2>Code Examples</h2>

                        {lesson.codeExamples.map((example, index) => (
                            <div className="lesson-example" key={index}>

                                <div className="example-header">
                                    <span>Java Example {index + 1}</span>
                                    <span>JAVA</span>
                                </div>

                                <pre>
                                    <code>{example}</code>
                                </pre>

                            </div>
                        ))}

                    </section>
                )}


                {/* Previous / Next Navigation */}

                <div className="lesson-navigation">

                    <button
                        disabled={!previousLesson}
                        onClick={() => {
                            if (previousLesson) {
                                navigate(`/lessons/${previousLesson._id}`);
                            }
                        }}
                    >
                        ← Previous Lesson
                    </button>

                    <button
                        disabled={!nextLesson}
                        onClick={() => {
                            if (nextLesson) {
                                navigate(`/lessons/${nextLesson._id}`);
                            }
                        }}
                    >
                        Next Lesson →
                    </button>

                </div>

            </main>


            {/* Right Table of Contents */}

            <aside className="lesson-toc">

                <h3>On This Page</h3>

                {headings.length > 0 ? (
                    headings.map((heading, index) => (
                        <a
                            key={index}
                            href={`#${heading.id}`}
                            className={
                                heading.level === 3
                                    ? "toc-subheading"
                                    : ""
                            }
                        >
                            {heading.text}
                        </a>
                    ))
                ) : (
                    <p className="text-gray-500 text-sm">
                        No sections available.
                    </p>
                )}

            </aside>

        </div>
    );
}

export default Lesson;
