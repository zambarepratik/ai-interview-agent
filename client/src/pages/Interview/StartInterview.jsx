import { useState } from "react";
import { useNavigate } from "react-router-dom";

import DashboardNavbar from "../../components/layout/DashboardNavbar";
import Button from "../../components/ui/Button";
import api from "../../services/api";

function StartInterview() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        interview_type: "",
        technology: "",
        difficulty: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleStartInterview = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const token = localStorage.getItem("token");

            const response = await api.post(
                "/start-interview",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log("Backend Response:", response.data);

            const interviewId = response.data.id;

            console.log("Interview ID:", interviewId);

            localStorage.setItem("interviewId", interviewId);

            navigate(`/interview/${interviewId}`);

        } catch (error) {

            console.log(error);

            alert("Unable to start interview.");

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-slate-950">

            <DashboardNavbar />

            <div className="max-w-3xl mx-auto px-6 py-12">

                <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-xl p-10">

                    <h1 className="text-4xl font-bold text-white text-center">
                        Start AI Interview
                    </h1>

                    <p className="text-slate-400 text-center mt-3">
                        Select interview details before starting.
                    </p>

                    <form
                        onSubmit={handleStartInterview}
                        className="mt-10 space-y-6"
                    >

                        <div>

                            <label className="block text-slate-300 mb-2">
                                Interview Type
                            </label>

                            <select
                                name="interview_type"
                                value={formData.interview_type}
                                onChange={handleChange}
                                required
                                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-white"
                            >
                                <option value="">Select</option>
                                <option value="Technical">Technical</option>
                                <option value="HR">HR</option>
                            </select>

                        </div>

                        <div>

                            <label className="block text-slate-300 mb-2">
                                Technology
                            </label>

                            <input
                                type="text"
                                name="technology"
                                value={formData.technology}
                                onChange={handleChange}
                                placeholder="Java, Python, MERN..."
                                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-white"
                            />

                        </div>

                        <div>

                            <label className="block text-slate-300 mb-2">
                                Difficulty
                            </label>

                            <select
                                name="difficulty"
                                value={formData.difficulty}
                                onChange={handleChange}
                                required
                                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-white"
                            >
                                <option value="">Select</option>
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>

                        </div>

                        <div className="pt-6">

                            <Button
                                type="submit"
                                disabled={loading}
                            >
                                {
                                    loading
                                        ? "Creating Interview..."
                                        : "🚀 Start Interview"
                                }
                            </Button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default StartInterview;