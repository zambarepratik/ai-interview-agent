import { useNavigate } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Features from "../../components/home/Features";
import About from "../../components/home/About";
import Footer from "../../components/common/Footer";
const Home = () => {

  const navigate = useNavigate();

  const handleStartInterview = () => {

    const token = localStorage.getItem("token");

    if (token) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }

  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <section className="mx-auto flex min-h-[85vh] max-w-7xl items-center justify-between px-10">

        {/* Left */}

        <div className="max-w-2xl">

          <p className="mb-4 text-blue-500 font-semibold uppercase tracking-widest">
            AI Powered Interview Preparation
          </p>

          <h1 className="text-6xl font-extrabold leading-tight">

            Crack Your <span className="text-blue-500">Dream Job</span>

            <br />

            with AI Interview Agent

          </h1>

          <p className="mt-8 text-lg leading-8 text-gray-400">

            Practice HR Interviews, Technical Interviews,
            Resume Analysis and receive AI-powered
            feedback instantly.

          </p>

          <div className="mt-10 flex gap-5">

            <button
              onClick={handleStartInterview}
              className="rounded-xl bg-blue-600 px-8 py-4 font-semibold transition hover:bg-blue-700"
            >
              Start Interview
            </button>

            <button
              className="rounded-xl border border-slate-700 px-8 py-4 font-semibold hover:border-blue-500"
            >
              Learn More
            </button>

          </div>

        </div>

        {/* Right */}

        <div>

          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700"
            alt="AI Interview"
            className="w-[550px] rounded-3xl shadow-2xl"
          />

        </div>

      </section>

      <Features />

      <About />

      <Footer />
    </div>
    
  );
};

export default Home;