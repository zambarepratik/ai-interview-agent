function QuestionCard({ question }) {

    return (

        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8">

            <h2 className="text-xl font-bold text-blue-400 mb-5">

                AI Question

            </h2>

            <p className="text-white text-lg leading-8">

                {question}

            </p>

        </div>

    );

}

export default QuestionCard;