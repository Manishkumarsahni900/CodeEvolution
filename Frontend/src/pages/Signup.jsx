import { useState } from "react";
import { signupUser } from "../services/authService";
import { Link } from "react-router-dom";

function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            const data = await signupUser({
                name,
                email,
                password
            });
            setMessage(data.message || "Account created successfully!");
        } catch (error) {
            setMessage(error.response?.data?.message || "Signup failed!");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
            <div className="w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[480px] p-6 sm:p-9 lg:p-11 rounded-2xl bg-[#2B2B2B] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
                <div className="text-center mb-7 sm:mb-9">
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2">
                        Create Account
                    </h1>
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                        Start your coding journey with CodeEvolution
                    </p>
                </div>

                <form onSubmit={handleSignup} className="space-y-6 sm:space-y-7">
                    {message && (
                        <p className="text-center text-sm text-orange-400">
                            {message}
                        </p>
                    )}
                    <div className="pb-1">
                        <label className="block mb-1.5 text-xs sm:text-sm font-medium text-gray-200 tracking-wide">
                            Full Name
                        </label>
                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            type="text"
                            placeholder="Enter your name"
                            className="w-full px-4 py-3 sm:px-5 sm:py-3.5 text-sm sm:text-base text-white placeholder-gray-500 rounded-lg bg-[#202124] border border-gray-600/80 outline-none transition-all duration-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/25"
                        />
                    </div>

                    <div className="pb-1">
                        <label className="block mb-1.5 text-xs sm:text-sm font-medium text-gray-200 tracking-wide">
                            Email Address
                        </label>
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 sm:px-5 sm:py-3.5 text-sm sm:text-base text-white placeholder-gray-500 rounded-lg bg-[#202124] border border-gray-600/80 outline-none transition-all duration-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/25"
                        />
                    </div>

                    <div className="pb-1">
                        <label className="block mb-1.5 text-xs sm:text-sm font-medium text-gray-200 tracking-wide">
                            Password
                        </label>
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            placeholder="Create a password"
                            className="w-full px-4 py-3 sm:px-5 sm:py-3.5 text-sm sm:text-base text-white placeholder-gray-500 rounded-lg bg-[#202124] border border-gray-600/80 outline-none transition-all duration-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/25"
                        />
                    </div>

                    <div className="pb-1">
                        <button
                            type="submit"
                            className="w-full bg-orange-500 hover:bg-orange-600 active:scale-[0.99] text-white font-semibold text-sm sm:text-base py-3 sm:py-3.5 rounded-lg shadow-lg shadow-orange-500/20 transition-all duration-200 cursor-pointer"
                        >
                            Create Account
                        </button>
                    </div>

                    <p className="text-center text-xs sm:text-sm text-gray-400 pt-2">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="text-orange-500 hover:text-orange-400 font-semibold hover:underline transition-colors"
                        >
                            Login
                        </Link>
                    </p>
                </form>
            </div>
        </div>
);
}

export default Signup;
