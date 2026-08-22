import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import api from "../../services/api";

import DashboardNavbar from "../../components/layout/DashboardNavbar";
import StatCard from "../../components/Dashboard/StatCard";
import Button from "../../components/ui/Button";
function Dashboard() {

    const navigate = useNavigate();

    const [dashboardData, setDashboardData] = useState({

        total_interviews: 0,
        completed_interviews: 0,
        average_score: 0

    });

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const response = await api.get("/dashboard");

            console.log(response.data);

            setDashboardData(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="min-h-screen bg-slate-950">

            <DashboardNavbar />

            <div className="max-w-7xl mx-auto px-8 py-10">

                {/* Hero Section */}

                <div className="flex flex-col md:flex-row justify-between items-center gap-8">

                    <div>

                        <h1 className="text-5xl font-bold text-white">

                            Welcome Back 👋

                        </h1>

                        <p className="text-slate-400 mt-4 text-lg">

                            Practice AI Interviews and improve your placement
                            preparation.

                        </p>

                    </div>

                    <div className="w-full md:w-64">

                        <Button
                            onClick={() => navigate("/start-interview")}
                        >
                            🚀 Start New Interview
                        </Button>

                    </div>

                </div>

                {/* Stats */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

                    <StatCard
                        title="Total Interviews"
                        value={dashboardData.total_interviews}
                    />

                    <StatCard
                        title="Completed"
                        value={dashboardData.completed_interviews}
                    />

                    <StatCard
                        title="Average Score"
                        value={`${dashboardData.average_score}%`}
                    />

                </div>

            </div>

        </div>

    );

}

export default Dashboard;