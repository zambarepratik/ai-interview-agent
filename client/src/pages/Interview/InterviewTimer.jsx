import { useEffect, useState } from "react";

function InterviewTimer() {

    const [seconds, setSeconds] = useState(1800);

    useEffect(() => {

        const timer = setInterval(() => {

            setSeconds((prev) => {

                if (prev <= 0) {

                    clearInterval(timer);

                    return 0;

                }

                return prev - 1;

            });

        }, 1000);

        return () => clearInterval(timer);

    }, []);

    const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
    const sec = String(seconds % 60).padStart(2, "0");

    return (

        <div className="bg-slate-900 border border-slate-800 rounded-xl px-5 py-3">

            <span className="text-red-400 font-bold text-xl">

                ⏱ {minutes}:{sec}

            </span>

        </div>

    );

}

export default InterviewTimer;