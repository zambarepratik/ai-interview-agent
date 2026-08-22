import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import DashboardNavbar from "../../components/layout/DashboardNavbar";
import api from "../../services/api";

import ProgressBar from "./ProgressBar";
import InterviewTimer from "./InterviewTimer";
import QuestionCard from "./QuestionCard";
import VoiceRecorder from "./VoiceRecorder";
import InterviewControls from "./InterviewControls";

function Interview() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [question, setQuestion] = useState(null);
    const [answer, setAnswer] = useState("");


    // Load first question
    useEffect(() => {

        loadQuestion(1);

        return () => {
            window.speechSynthesis.cancel();
        };

    }, []);


    // Load question
    const loadQuestion = async (questionNo) => {

        try {

            const response = await api.get(
                `/interview/${id}/question/${questionNo}`
            );

            setQuestion(response.data);

            speakQuestion(response.data.question);

        } catch (error) {

            console.log(error);

        }

    };


    // Submit current answer
    const submitAnswer = async () => {

        try {

            // Save answer and evaluate using AI
            await api.post("/submit-answer", {
                question_id: question.id,
                answer: answer,
            });


            // Get next question
            const nextResponse = await api.get(
                `/next-question/${question.id}`
            );

            console.log(nextResponse.data);


            // Interview completed
            if (
                nextResponse.data.message ===
                "Interview Completed"
            ) {

                const result = await api.post(
                    `/finish-interview/${id}`
                );

                console.log(
                    "Interview Result:",
                    result.data
                );


            navigate("/result", {
                state: {
                    ...response.data,
                    interview_id: id
                }
            });

                return;

            }


            // Show next question
            setQuestion(nextResponse.data);

            setAnswer("");

            speakQuestion(
                nextResponse.data.question
            );


        } catch (error) {

            console.log(
                "Submit Answer Error:",
                error
            );

        }

    };


    // Finish interview manually
const finishInterview = async () => {
    try {

        const response = await api.post(
            `/finish-interview/${id}`
        );

        console.log("Finish Interview Response:", response.data);

        navigate("/result", {
            state: {
                ...response.data,
                interview_id: id
            }
        });

    } catch (error) {

        console.log("Finish Interview Error:", error);

    }
};


    // Text to Speech
    const speakQuestion = (text) => {

        if (!text) return;

        window.speechSynthesis.cancel();

        const speech =
            new SpeechSynthesisUtterance(text);

        speech.lang = "en-US";

        speech.rate = 0.9;

        speech.pitch = 1;

        speech.volume = 1;

        window.speechSynthesis.speak(
            speech
        );

    };


    return (

        <div className="min-h-screen bg-slate-950">

            <DashboardNavbar />


            <div className="max-w-6xl mx-auto px-6 py-10">


                {/* Header */}

                <div className="flex justify-between items-center">

                    <div>

                        <h1 className="text-4xl font-bold text-white">

                            AI Interview

                        </h1>

                        <p className="text-slate-400 mt-2">

                            Answer carefully and confidently.

                        </p>

                    </div>


                    <InterviewTimer />

                </div>



                {/* Progress */}

                <div className="mt-8">

                    {question && (

                        <ProgressBar
                            current={question.question_no}
                            total={10}
                        />

                    )}

                </div>



                {/* Question */}

                <div className="mt-8">

                    {question && (

                        <QuestionCard
                            question={question.question}
                        />

                    )}

                </div>



                {/* Voice Recorder */}

                <div className="mt-8">

                    <VoiceRecorder
                        answer={answer}
                        setAnswer={setAnswer}
                    />

                </div>



                {/* Answer */}

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mt-8">

                    <h2 className="text-xl font-bold text-blue-400">

                        Your Answer

                    </h2>


                    <textarea
                        rows={8}
                        value={answer}
                        onChange={(e) =>
                            setAnswer(e.target.value)
                        }
                        placeholder="Type your answer..."
                        className="w-full mt-6 rounded-2xl bg-slate-800 border border-slate-700 text-white p-5 focus:outline-none focus:border-blue-500 resize-none"
                    />

                </div>



                {/* Interview Controls */}

                <InterviewControls
                    submit={submitAnswer}
                    finish={finishInterview}
                />

            </div>

        </div>

    );

}

export default Interview;
