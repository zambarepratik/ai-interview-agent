import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import DashboardNavbar from "../../components/layout/DashboardNavbar";
import Button from "../../components/ui/Button";
import api from "../../services/api";

function Result() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (id) {
            loadResult();
        }

    }, [id]);


    const loadResult = async () => {

        try {

            console.log("Loading Result For Interview ID:", id);

            const response = await api.get(
                `/interview-result/${id}`
            );

            console.log(
                "Interview Result:",
                response.data
            );

            setResult(response.data);

        } catch (error) {

            console.log(
                "Result Error:",
                error
            );

        } finally {

            setLoading(false);

        }

    };


    if (loading) {

        return (

            <div className="min-h-screen bg-slate-950">

                <DashboardNavbar />

                <div className="flex justify-center items-center min-h-[70vh]">

                    <p className="text-white text-xl">
                        Loading result...
                    </p>

                </div>

            </div>

        );

    }


    if (!result) {

        return (

            <div className="min-h-screen bg-slate-950">

                <DashboardNavbar />

                <div className="flex flex-col justify-center items-center min-h-[70vh]">

                    <h1 className="text-3xl font-bold text-red-400">

                        Result Not Found

                    </h1>

                    <p className="text-slate-400 mt-3">

                        Unable to load this interview result.

                    </p>

                    <Button
                        className="mt-6"
                        onClick={() => navigate("/dashboard")}
                    >
                        Go To Dashboard
                    </Button>

                </div>

            </div>

        );

    }


    return (

        <div className="min-h-screen bg-slate-950">

            <DashboardNavbar />

            <div className="max-w-5xl mx-auto px-6 py-10">

                {/* HEADER */}

                <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-xl p-10">

                    <div className="text-center">

                        <h1 className="text-5xl font-bold text-white">

                            🎉 Interview Completed

                        </h1>

                        <p className="text-slate-400 mt-4">

                            Here is your detailed interview result.

                        </p>

                    </div>


                    {/* SCORE */}

                    <div className="mt-12 text-center">

                        <h2 className="text-slate-400 text-xl">

                            Overall Score

                        </h2>

                        <h1 className="text-7xl font-bold text-blue-500 mt-4">

                            {result.percentage ?? 0}%

                        </h1>

                        <p className="text-green-400 text-xl mt-4">

                            Interview Completed ⭐

                        </p>

                    </div>


                    {/* SUMMARY */}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

                        <div className="bg-slate-800 rounded-2xl p-6 text-center">

                            <h3 className="text-slate-400">

                                Total Score

                            </h3>

                            <p className="text-4xl text-green-400 font-bold mt-3">

                                {result.total_score ?? 0}

                            </p>

                        </div>


                        <div className="bg-slate-800 rounded-2xl p-6 text-center">

                            <h3 className="text-slate-400">

                                Percentage

                            </h3>

                            <p className="text-4xl text-blue-400 font-bold mt-3">

                                {result.percentage ?? 0}%

                            </p>

                        </div>


                        <div className="bg-slate-800 rounded-2xl p-6 text-center">

                            <h3 className="text-slate-400">

                                Questions Attempted

                            </h3>

                            <p className="text-4xl text-purple-400 font-bold mt-3">

                                {result.total_questions ?? 0}

                            </p>

                        </div>

                    </div>


                    {/* QUESTION FEEDBACK */}

                    <div className="mt-12">

                        <h2 className="text-3xl font-bold text-white">

                            Question-wise Feedback

                        </h2>


                        <div className="space-y-6 mt-6">

                            {result.questions &&
                            result.questions.length > 0 ? (

                                result.questions.map((item) => (

                                    <div
                                        key={item.question_no}
                                        className="bg-slate-800 border border-slate-700 rounded-2xl p-6"
                                    >

                                        <h3 className="text-xl font-semibold text-white">

                                            Q{item.question_no}.{" "}

                                            {item.question}

                                        </h3>


                                        <div className="mt-5">

                                            <p className="text-slate-400">

                                                Score

                                            </p>

                                            <p className="text-2xl font-bold text-blue-400 mt-1">

                                                {item.score ?? 0}/10

                                            </p>

                                        </div>


                                        <div className="mt-5">

                                            <p className="text-slate-400">

                                                Your Answer

                                            </p>

                                            <p className="text-white mt-2 bg-slate-900 rounded-xl p-4">

                                                {item.user_answer ||
                                                    "No answer provided."}

                                            </p>

                                        </div>


                                        <div className="mt-5">

                                            <p className="text-slate-400">

                                                🤖 AI Feedback

                                            </p>

                                            <p className="text-slate-200 mt-2 bg-slate-900 rounded-xl p-4">

                                                {item.feedback ||
                                                    "No feedback available."}

                                            </p>

                                        </div>

                                    </div>

                                ))

                            ) : (

                                <p className="text-slate-400">

                                    No question feedback available.

                                </p>

                            )}

                        </div>

                    </div>


                    {/* BUTTONS */}

                    <div className="flex flex-col md:flex-row gap-6 mt-12">

                        <Button
                            onClick={() => navigate("/dashboard")}
                        >
                            Back To Dashboard
                        </Button>


                        <Button
                            className="bg-slate-700 hover:bg-slate-600"
                            onClick={() => navigate("/history")}
                        >
                            View History
                        </Button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Result;