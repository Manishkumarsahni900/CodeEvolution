
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-[#242424] border-t border-neutral-800 text-gray-300">

            <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

                    {/* Brand Section */}
                    <div>
                        <Link to="/" className="text-2xl font-bold text-white">
                            Langorith<span className="text-orange-500">.</span>
                        </Link>

                        <p className="mt-4 text-sm text-gray-400 leading-7 max-w-sm">
                            Learn programming, practice coding and
                            build your skills step by step.
                            Your coding journey starts here.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-5">
                            Quick Links
                        </h3>

                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link to="/" className="hover:text-orange-400 transition">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/#courses" className="hover:text-orange-400 transition">
                                    Courses
                                </Link>
                            </li>
                            <li>
                                <Link to="/login" className="hover:text-orange-400 transition">
                                    Login
                                </Link>
                            </li>
                            <li>
                                <Link to="/signup" className="hover:text-orange-400 transition">
                                    Sign Up
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Learning Section */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-5">
                            Keep Learning
                        </h3>

                        <p className="text-sm text-gray-400 leading-7">
                            Explore new programming languages,
                            understand concepts and improve your
                            problem-solving skills with Langorith.
                        </p>

                        <Link
                            to="/#courses"
                            className="inline-block mt-4 text-orange-400 text-sm font-semibold hover:text-orange-300 transition"
                        >
                            Explore Courses →
                        </Link>
                    </div>

                </div>

                {/* Bottom Section */}
                <div className="border-t border-neutral-700 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">

                    <p className="text-gray-500 text-center">
                        © {new Date().getFullYear()} Langorith. All rights reserved.
                    </p>

                    <p className="text-gray-400 text-center">
                        Designed & Developed by{" "}
                        <span className="text-orange-400 font-semibold">
                            Manish Kumar
                        </span>
                    </p>

                </div>

            </div>
        </footer>
    );
}

export default Footer;
