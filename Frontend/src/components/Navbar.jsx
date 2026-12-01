import { Link, NavLink } from "react-router-dom";
function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full bg-[#242424]/95 backdrop-blur-md border-b border-neutral-800">
            <nav className="w-full px-[8%] h-16 flex items-center justify-between">
                <div>
                    <Link
                        to="/"
                        className="relative left-[80px] text-lg sm:text-xl font-bold tracking-tight text-white hover:text-orange-400 transition-colors"
                    >
                        CodeEvolution
                    </Link>
                </div>

                <div className="flex items-center gap-4 sm:gap-7">
                    <div className="flex items-center gap-4 sm:gap-6">
                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                `text-sm font-medium transition-colors duration-200 ${
                                    isActive
                                        ? "text-orange-400"
                                        : "text-neutral-300 hover:text-orange-400"
                                }`
                            }
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/courses"
                            className={({ isActive }) =>
                                `text-sm font-medium transition-colors duration-200 ${
                                    isActive
                                        ? "text-orange-400"
                                        : "text-neutral-300 hover:text-orange-400"
                                }`
                            }
                        >
                            Courses
                        </NavLink>
                    </div>

                    <span className="text-neutral-600 text-lg select-none">
                        |
                    </span>

                    <div className=" flex items-center gap-2.5 sm:gap-3">
                        <Link
                            to="/login"
                            className="px-3.5 py-1.5 text-sm font-medium text-neutral-200 hover:text-orange-400 rounded-lg hover:bg-neutral-800 transition-colors"
                        >
                            Login
                        </Link>

                        <Link
                            to="/signup"
                            className="px-4 py-1.5 text-sm font-semibold text-white bg-orange-500 hover:bg-orange-700 active:scale-[0.98] rounded-lg shadow-sm shadow-orange-500/20 transition-all"
                        >
                            Sign Up
                        </Link>
                    </div>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;