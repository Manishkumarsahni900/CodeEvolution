import { useState } from "react";
import { loginUser } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const data = await loginUser({
                email,
                password
            });
            // JWT token save
            localStorage.setItem("token", data.token);
            setMessage(data.message || "Login successful!");
            navigate("/");
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Login failed!"
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-8">
            <div className="w-full max-w-md p-6 sm:p-8 rounded-lg bg-[#2B2B2B]">
                <h1 className="text-2xl font-bold text-center mb-2">
                    Welcome Back
                </h1>
                <p className="text-center text-gray-400 mb-8">
                    Login to continue learning
                </p>
                <form onSubmit={handleLogin} className="space-y-5">
                    {message &&(
                        <p className="text-center text-sm text-orange-400">
                            {message}
                        </p>
                    )}
                    <div>
                        <label className="block mb-2 text-sm">
                            Email Address
                        </label>
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder="Enter your email"
                            className="w-full p-3 rounded-md bg-[#202124] border border-gray-600 outline-none focus:border-orange-500"
                        />
                    </div>
                    <div>
                        <label className="block mb-2 text-sm">
                            Password
                        </label>
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            placeholder="Enter your password"
                            className="w-full p-3 rounded-md bg-[#202124] border border-gray-600 outline-none focus:border-orange-500"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-md transition"
                    >
                        Login
                    </button>
                    <p className="text-center text-sm text-gray-400">
                        Don't have an account?{" "}
                        <Link to="/signup" className="text-orange-500 hover:underline">
                            Sign Up
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Login;
