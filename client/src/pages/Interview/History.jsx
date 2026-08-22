import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import DashboardNavbar from "../../components/layout/DashboardNavbar";
import Button from "../../components/ui/Button";
import api from "../../services/api";

function History() {

    const navigate = useNavigate();

    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);


    // ==========================================
    // LOAD INTERVIEW HISTORY
    // ==========================================

    useEffect(() => {

        loadHistory();

    }, []);


    const loadHistory = async () => {

        try {

            const response = await api.get(
                "/interview-history"
            );

            console.log(
                "Interview History:",
                response.data
            );

            setInterviews(response.data);

        } catch (error) {

            console.log(
                "History Error:",
                error
            );

        } finally {

            setLoading(false);

        }

    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <div className="min-h-screen bg-slate-950">

                <DashboardNavbar />

                <div className="flex justify-center items-center min-h-[70vh]">

                    <p className="text-white text-xl">

                        Loading interview history...

                    </p>

                </div>

            </div>

        );

    }


    return (

        <div className="min-h-screen bg-slate-950">

            <DashboardNavbar />

            <div className="max-w-6xl mx-auto px-6 py-10">


                {/* HEADER */}

                <h1 className="text-4xl font-bold text-white">

                    Interview History

                </h1>

                <p className="text-slate-400 mt-2">

                    View all your previous interview attempts.

                </p>


                {/* ================================= */}
                {/* NO HISTORY */}
                {/* ================================= */}

                {interviews.length === 0 ? (

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 mt-10 text-center">

                        <h2 className="text-2xl font-bold text-white">

                            No Interviews Yet

                        </h2>

                        <p className="text-slate-400 mt-3">

                            Complete an interview to see it here.

                        </p>

                        <Button
                            className="mt-6"
                            onClick={() =>
                                navigate("/dashboard")
                            }
                        >
                            Start Interview
                        </Button>

                    </div>

                ) : (


                    /* ================================= */
                    /* HISTORY LIST */
                    /* ================================= */

                    <div className="grid gap-6 mt-10">

                        {interviews.map((item) => (

                            <div
                                key={item.id}
                                className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
                            >

                                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">


                                    {/* INTERVIEW INFO */}

                                    <div>

                                        <h2 className="text-2xl font-semibold text-white">

                                            {item.technology ||
                                                "Technical Interview"}

                                        </h2>

                                        <p className="text-slate-400 mt-2">

                                            Interview Type :{" "}

                                            {item.interview_type ||
                                                "Technical"}

                                        </p>

                                        <p className="text-slate-400">

                                            Difficulty :{" "}

                                            {item.difficulty ||
                                                "Not Available"}

                                        </p>

                                        <p className="text-slate-400">

                                            Date :{" "}

                                            {item.completed_at
                                                ? new Date(
                                                    item.completed_at
                                                ).toLocaleDateString(
                                                    "en-IN",
                                                    {
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric"
                                                    }
                                                )
                                                : "Not Available"}

                                        </p>

                                    </div>


                                    {/* SCORE */}

                                    <div className="text-center">

                                        <p className="text-slate-400">

                                            Score

                                        </p>

                                        <h2 className="text-4xl font-bold text-blue-500">

                                            {item.percentage ?? 0}%

                                        </h2>

                                        <p className="text-slate-500 text-sm mt-1">

                                            {item.total_score ?? 0} / 100

                                        </p>

                                    </div>


                                    {/* STATUS + BUTTON */}

                                    <div className="flex flex-col items-center gap-3">

                                        <span className="bg-green-600 px-4 py-2 rounded-full text-white text-sm">

                                            {item.status ||
                                                "Completed"}

                                        </span>

                                            <Button
                                                className="w-44"
                                                onClick={() =>
                                                    navigate(`/result/${item.id}`)
                                                }
                                            >
                                                View Result
                                            </Button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>

    );

}

export default History;
