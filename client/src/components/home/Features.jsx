const features = [
  {
    title: "AI Mock Interview",
    description:
      "Practice real HR and Technical interviews with our AI interviewer.",
  },
  {
    title: "Resume Analysis",
    description:
      "Upload your resume and get instant AI-powered feedback.",
  },
  {
    title: "Coding Assessment",
    description:
      "Solve coding problems in a real interview environment.",
  },
  {
    title: "Performance Report",
    description:
      "Get detailed reports with strengths and improvement areas.",
  },
  {
    title: "Interview History",
    description:
      "Access all your previous interviews anytime.",
  },
  {
    title: "24/7 Practice",
    description:
      "Practice unlimited interviews whenever you want.",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="bg-slate-900 py-24"
    >
      <div className="mx-auto max-w-7xl px-8">

        <div className="mb-16 text-center">

          <h2 className="text-5xl font-bold text-white">
            Powerful Features
          </h2>

          <p className="mt-4 text-lg text-gray-400">
            Everything you need to crack your dream job.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-3xl border border-slate-800 bg-slate-950 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20"
            >
              <h3 className="mb-4 text-2xl font-bold text-white">
                {feature.title}
              </h3>

              <p className="leading-7 text-gray-400">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Features;