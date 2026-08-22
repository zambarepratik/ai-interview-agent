const About = () => {
  return (
    <section
      id="about"
      className="bg-slate-950 py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-8 lg:grid-cols-2">

        {/* Left Side */}
        <div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[4px] text-blue-500">
            ABOUT PLATFORM
          </p>

          <h2 className="text-5xl font-bold leading-tight text-white">
            Prepare Smarter
            <br />
            With AI
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-400">
            AI Interview Agent is designed for students and job seekers who
            want to improve their interview skills using Artificial
            Intelligence.
          </p>

          <p className="mt-5 text-lg leading-8 text-gray-400">
            Practice Technical Interviews, HR Interviews, Coding Challenges,
            Resume Analysis and receive instant AI-powered feedback that helps
            you improve after every interview.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-3xl font-bold text-blue-500">
                24/7
              </h3>

              <p className="mt-2 text-gray-400">
                AI Available Anytime
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-3xl font-bold text-blue-500">
                100%
              </h3>

              <p className="mt-2 text-gray-400">
                Personalized Feedback
              </p>
            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="relative">

          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800"
            alt="AI Interview"
            className="rounded-3xl border border-slate-800 shadow-2xl"
          />

          <div className="absolute -bottom-6 -left-6 rounded-2xl border border-slate-700 bg-slate-900 px-6 py-4 shadow-xl">

            <h3 className="text-2xl font-bold text-white">
              AI Powered
            </h3>

            <p className="text-gray-400">
              Mock Interview Platform
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;