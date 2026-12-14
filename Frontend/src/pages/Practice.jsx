import { runCode, submitCode } from "../services/submissionService";
import { getQuestions } from "../services/questionService";
import { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";

function Practice() {
    const [language, setLanguage] = useState("Java");
    const [output, setOutput] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [submitLoading, setSubmitLoading] = useState(false);
    const [submitResult, setSubmitResult] = useState(null);
    const [submitError, setSubmitError] = useState("");

    const [questions, setQuestions] = useState([]);
    const [selectedQuestion, setSelectedQuestion] = useState(null);
    const [questionsLoading, setQuestionsLoading] = useState(true);
    const [questionsError, setQuestionsError] = useState("");

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                setQuestionsLoading(true);
                setQuestionsError("");

                const response = await getQuestions();

                const codingQuestions = response.questions.filter(
                    (question) => question.type === "Coding"
                );

                setQuestions(codingQuestions);

                if (codingQuestions.length > 0) {
                    setSelectedQuestion(codingQuestions[0]);
                }

            } catch (error) {
                setQuestionsError(
                    error.response?.data?.message || "Failed to fetch questions."
                );
            } finally {
                setQuestionsLoading(false);
            }
        };
        fetchQuestions();
    }, []);

    const [code, setCode] = useState(`public class Main {
        public static void main(String[] args) {
            System.out.println("Hello, Langorith!");
        }
    }`);

    const handleLanguageChange = (e) => {
        const selectedLanguage = e.target.value;
        setLanguage(selectedLanguage);

        if (selectedLanguage === "Java") {
            setCode(`public class Main {
                public static void main(String[] args) {
                    System.out.println("Hello, Langorith!");
                }
            }`);
        } 
        else if (selectedLanguage === "Python") {
            setCode(`print("Hello, Langorith!")`);
        } 
        else if (selectedLanguage === "C++") {
            setCode(`#include <iostream>
            using namespace std;
            int main() {
                cout << "Hello, Langorith!" << endl;
                return 0;
            }`);
        } 
        else if (selectedLanguage === "C") {
            setCode(`#include <stdio.h>
            int main() {
                printf("Hello, Langorith!");
                return 0;
            }`);
        }
    };

    const handleRunCode = async () => {
        try {
            setLoading(true);
            setOutput("");
            setError("");

            const response = await runCode({
                questionId: "6b070ac7a9679cc9f34791b7",
                sourceCode: code,
                language: language
            });

            const result = response.result;

            if (result.stdout) {
                setOutput(result.stdout);
            } else if (result.compile_output) {
                setError(result.compile_output);
            } else if (result.stderr) {
                setError(result.stderr);
            } else {
                setOutput(result.status?.description || "Execution completed.");
            }

        } catch (err) {
            setError(
                err.response?.data?.message || "Code execution failed!"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleSubmitCode = async () => {
        try {
            setSubmitLoading(true);
            setSubmitResult(null);
            setSubmitError("");

            const response = await submitCode({
                questionId: "6b070ac7a9679cc9f34791b7",
                sourceCode: code,
                language: language
            });

            setSubmitResult(response.submission);

        } catch (err) {
            setSubmitError(
                err.response?.data?.message || "Code submission failed!"
            );
        } finally {
            setSubmitLoading(false);
        }
    };
    return (
        <div className="min-h-screen bg-[#202124] text-gray-200 p-4 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Question Section */}
                <div className="bg-[#2B2B2B] rounded-xl p-5">
                    <h1 className="text-2xl font-bold text-white mb-5">
                        Coding Practice
                    </h1>

                    {questionsLoading ? (
                        <p className="text-gray-400">Loading questions...</p>
                    ) : questionsError ? (
                        <p className="text-red-400">{questionsError}</p>
                    ) : questions.length === 0 ? (
                        <p className="text-gray-400">
                            No coding questions available.
                        </p>
                    ) : (
                        <>
                            <label className="block text-gray-300 mb-2">
                                Select Question
                            </label>

                            <select
                                value={selectedQuestion?._id || ""}
                                onChange={(e) => {
                                    const question = questions.find(
                                        (item) => item._id === e.target.value
                                    );
                                    setSelectedQuestion(question);
                                }}
                                className="w-full bg-[#202124] text-white border border-neutral-600 rounded-lg px-3 py-2 mb-5 outline-none"
                            >
                                {questions.map((question) => (
                                    <option key={question._id} value={question._id}>
                                        {question.title}
                                    </option>
                                ))}
                            </select>

                            <span className="text-orange-400 text-sm font-semibold">
                                {selectedQuestion?.difficulty}
                            </span>

                            <h2 className="text-xl font-semibold text-white mt-3 mb-4">
                                {selectedQuestion?.title}
                            </h2>

                            <p className="text-gray-400 leading-7 mb-5">
                                {selectedQuestion?.description}
                            </p>

                            {selectedQuestion?.examples?.length > 0 && (
                                <>
                                    <h3 className="text-white font-semibold mb-2">
                                        Example
                                    </h3>

                                    {selectedQuestion.examples.map((example, index) => (
                                        <div
                                            key={index}
                                            className="bg-[#202124] p-4 rounded-lg mb-3"
                                        >
                                            <p className="text-gray-400 text-sm mb-2">
                                                Input:
                                            </p>
                                            <code className="text-green-400">
                                                {example.input || "No input"}
                                            </code>

                                            <p className="text-gray-400 text-sm mt-3 mb-2">
                                                Output:
                                            </p>
                                            <code className="text-green-400">
                                                {example.output}
                                            </code>

                                            {example.explanation && (
                                                <p className="text-gray-400 text-sm mt-3">
                                                    Explanation: {example.explanation}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </>
                            )}

                            {selectedQuestion?.constraints?.length > 0 && (
                                <>
                                    <h3 className="text-white font-semibold mt-5 mb-2">
                                        Constraints
                                    </h3>

                                    <ul className="list-disc pl-5 text-gray-400 space-y-2">
                                        {selectedQuestion.constraints.map(
                                            (constraint, index) => (
                                                <li key={index}>{constraint}</li>
                                            )
                                        )}
                                    </ul>
                                </>
                            )}
                        </>
                    )}
                </div>
                {/* Editor Section */}
                <div className="bg-[#2B2B2B] rounded-xl overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-3 p-4 border-b border-neutral-700">
                        <h2 className="text-white font-semibold">
                            Code Editor
                        </h2>

                        <select
                            value={language}
                            onChange={handleLanguageChange}
                            className="bg-[#202124] text-white border border-neutral-600 rounded-lg px-3 py-2 outline-none"
                        >
                            <option value="Java">Java</option>
                            <option value="C">C</option>
                            <option value="C++">C++</option>
                            <option value="Python">Python</option>
                        </select>
                    </div>
                    <Editor
                        height="450px"
                        language={
                            language === "Java" ? "java" :
                            language === "C++" ? "cpp" :
                            language === "C" ? "c" :
                            "python"
                        }
                        theme="vs-dark"
                        value={code}
                        onChange={(value) => setCode(value || "")}
                        options={{
                            fontSize: 14,
                            minimap: { enabled: false },
                            automaticLayout: true,
                            scrollBeyondLastLine: false,
                            padding: { top: 15 },
                            syntaxHighlighting: true,
                            colorDecorators: true
                        }}
                    />


                    <div className="flex justify-end gap-3 p-4 border-t border-neutral-700">
                        <button
                            className="bg-neutral-600 hover:bg-neutral-500 text-white px-5 py-2 rounded-lg"
                            onClick={() => setCode("")}
                        >
                            Reset
                        </button>

                        <button
                            onClick={handleRunCode}
                            disabled={loading}
                            className="bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white px-6 py-2 rounded-lg font-semibold"
                        >
                            {loading ? "Running..." : "Run Code"}
                        </button>
                        <button
                            onClick={handleSubmitCode}
                            disabled={submitLoading}
                            className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-6 py-2 rounded-lg font-semibold"
                        >
                            {submitLoading ? "Submitting..." : "Submit Code"}
                        </button>
                    </div>
                </div>
                <div className="p-4 border-t border-neutral-700">
                    {output && !error && !loading && (
                        <p className="text-green-400 text-sm font-semibold mb-3">
                            ✓ Your code executed successfully!
                        </p>
                    )}
                    <h3 className="text-white font-semibold mb-3">
                        Output
                    </h3>

                    <div className="bg-[#202124] rounded-lg p-4 min-h-[100px]">
                        {loading && (
                            <p className="text-yellow-400">Executing your code...</p>
                        )}

                        {error && (
                            <pre className="text-red-400 whitespace-pre-wrap">
                                {error}
                            </pre>
                        )}

                        {output && (
                            <pre className="text-green-400 whitespace-pre-wrap">
                                {output}
                            </pre>
                        )}

                        {!loading && !error && !output && (
                            <p className="text-gray-500 text-sm">
                                Run your code to see the output here.
                            </p>
                        )}
                        {submitError && (
                            <p className="text-red-400 mt-3">
                                {submitError}
                            </p>
                        )}

                        {submitResult && (
                            <div className="mt-4 bg-[#202124] rounded-lg p-4">
                                <h3 className={`font-bold text-lg ${
                                    submitResult.status === "Accepted"
                                        ? "text-green-400"
                                        : "text-red-400"
                                }`}>
                                    {submitResult.status}
                                </h3>

                                <p className="text-gray-400 mt-2">
                                    Test Cases Passed: {submitResult.passedTestCases}/
                                    {submitResult.totalTestCases}
                                </p>

                                <p className="text-gray-400 mt-1">
                                    Execution Time: {submitResult.executionTime} seconds
                                </p>

                                    <p className="text-gray-400 mt-1">
                                        Memory: {submitResult.memory} KB
                                    </p>
                                </div>
                            )}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Practice;
