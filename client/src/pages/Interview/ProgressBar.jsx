function ProgressBar({ current, total }) {

    const progress = (current / total) * 100;

    return (

        <div className="w-full">

            <div className="flex justify-between text-sm text-slate-400 mb-2">

                <span>
                    Question {current} / {total}
                </span>

                <span>
                    {Math.round(progress)}%
                </span>

            </div>

            <div className="w-full bg-slate-800 rounded-full h-3">

                <div
                    className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                />

            </div>

        </div>

    );

}

export default ProgressBar;