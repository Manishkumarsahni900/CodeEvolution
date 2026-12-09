
import { useState } from "react";
import { loginUser } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const data = await loginUser({
                email,
                password
            });

            localStorage.setItem("token", data.token);
            setMessage(data.message || "Login successful!");
            navigate("/");
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Login failed!"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-[#202124] px-5 py-12">

            <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl border border-neutral-700 bg-[#292929] shadow-2xl">

                {/* Left Branding Section */}
                <div className="hidden md:flex flex-col justify-between p-10 lg:p-12 bg-gradient-to-br from-[#33251d] via-[#292929] to-[#202124]">

                    <Link to="/" className="text-2xl font-bold text-white tracking-tight">
                        Langorith<span className="text-orange-500">.</span>
                    </Link>

                    <div>
                        <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-orange-500/15 border border-orange-500/20 text-orange-400 text-2xl font-bold mb-7">
                            L
                        </div>

                        <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                            Your coding journey
                            <span className="text-orange-400"> continues here.</span>
                        </h2>

                        <p className="mt-5 text-gray-400 leading-7">
                            Learn programming, practice your skills and
                            keep moving forward with Langorith.
                        </p>
                    </div>

                    <p className="text-sm text-gray-500">
                        Learn. Practice. Grow.
                    </p>
                </div>

                {/* Login Form */}
                <div className="p-7 sm:p-10 lg:p-12">

                    <div className="mb-9">
                        <Link to="/" className="md:hidden text-xl font-bold text-white">
                            Langorith<span className="text-orange-500">.</span>
                        </Link>

                        <p className="text-orange-400 text-sm font-semibold mt-5">
                            WELCOME BACK
                        </p>

                        <h1 className="text-3xl font-bold text-white mt-3">
                            Login to your account
                        </h1>

                        <p className="text-gray-400 text-sm mt-3">
                            Enter your details to continue learning.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">

                        {message && (
                            <div className="p-3 rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 text-sm">
                                {message}
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                                className="w-full px-4 py-3.5 rounded-lg bg-[#202124] border border-neutral-700 text-white placeholder-gray-500 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    className="w-full px-4 py-3.5 pr-20 rounded-lg bg-[#202124] border border-neutral-700 text-white placeholder-gray-500 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-orange-400 hover:text-orange-300"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 rounded-lg bg-orange-500 hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-all duration-200 shadow-lg shadow-orange-500/10"
                        >
                            {loading ? "Logging in..." : "Login to Account"}
                        </button>

                    </form>

                    <div className="mt-8 pt-6 border-t border-neutral-700">
                        <p className="text-center text-sm text-gray-400">
                            Don't have an account?{" "}
                            <Link
                                to="/signup"
                                className="text-orange-400 font-semibold hover:text-orange-300 transition-colors"
                            >
                                Create Account
                            </Link>
                        </p>
                    </div>

                </div>
            </div>
        </main>
    );
}

export default Login;
