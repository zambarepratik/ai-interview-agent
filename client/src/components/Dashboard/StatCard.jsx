function StatCard({ title, value }) {

    return (

        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-lg hover:border-blue-500 transition duration-300">

            <p className="text-slate-400 text-sm">
                {title}
            </p>

            <h2 className="text-4xl font-bold text-white mt-3">
                {value}
            </h2>

        </div>

    );

}

export default StatCard;