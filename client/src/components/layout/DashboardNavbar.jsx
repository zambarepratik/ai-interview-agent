import { Link, useNavigate } from "react-router-dom";

function DashboardNavbar() {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (

        <nav className="bg-slate-950 border-b border-slate-800">

            <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

                <Link
                    to="/dashboard"
                    className="text-2xl font-bold text-blue-500"
                >
                    AI Interview Agent
                </Link>

                <div className="flex items-center gap-4">

                    <Link
                        to="/dashboard"
                        className="text-slate-300 hover:text-blue-400 transition"
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/history"
                        className="text-slate-300 hover:text-blue-400 transition"
                    >
                        History
                    </Link>

                    <Link
                        to="/profile"
                        className="text-white hover:text-blue-400"
                    >
                        Profile
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-white"
                    >
                        Logout
                    </button>

                </div>

            </div>

        </nav>

    );

}

export default DashboardNavbar;