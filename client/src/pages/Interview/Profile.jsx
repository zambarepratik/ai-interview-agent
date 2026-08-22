import { useEffect, useState } from "react";
import DashboardNavbar from "../../components/layout/DashboardNavbar";
import Button from "../../components/ui/Button";
import api from "../../services/api";

function Profile() {

    const [user, setUser] = useState({
        name: "",
        email: "",
        total_interviews: 0,
        average_score: 0,
        best_score: 0,
    });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {

            const response = await api.get("/profile/1");

            console.log(response.data);

            setUser(response.data);

        } catch (error) {

            console.log(error);

        }
    };

    return (

        <div className="min-h-screen bg-slate-950">

            <DashboardNavbar />

            <div className="max-w-5xl mx-auto px-6 py-10">

                <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-xl p-10">

                    <div className="flex flex-col md:flex-row items-center gap-8">

                        <div className="w-36 h-36 rounded-full bg-blue-600 flex items-center justify-center text-5xl font-bold text-white">

                            {user.name ? user.name.charAt(0) : "U"}

                        </div>

                        <div>

                            <h1 className="text-4xl font-bold text-white">

                                {user.name}

                            </h1>

                            <p className="text-slate-400 mt-2">

                                {user.email}

                            </p>

                        </div>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

                        <div className="bg-slate-800 rounded-2xl p-6 text-center">

                            <h3 className="text-slate-400">

                                Total Interviews

                            </h3>

                            <h2 className="text-5xl font-bold text-blue-500 mt-4">

                                {user.total_interviews}

                            </h2>

                        </div>

                        <div className="bg-slate-800 rounded-2xl p-6 text-center">

                            <h3 className="text-slate-400">

                                Average Score

                            </h3>

                            <h2 className="text-5xl font-bold text-green-400 mt-4">

                                {user.average_score}%

                            </h2>

                        </div>

                        <div className="bg-slate-800 rounded-2xl p-6 text-center">

                            <h3 className="text-slate-400">

                                Best Score

                            </h3>

                            <h2 className="text-5xl font-bold text-yellow-400 mt-4">

                                {user.best_score}%

                            </h2>

                        </div>

                    </div>

                    <div className="mt-12">

                        <h2 className="text-2xl font-semibold text-white mb-6">

                            Account Settings

                        </h2>

                        <div className="grid gap-4">

                            <Button>
                                Edit Profile
                            </Button>

                            <Button className="bg-red-600 hover:bg-red-700">
                                Logout
                            </Button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Profile;