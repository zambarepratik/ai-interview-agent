import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-10 py-5 backdrop-blur-md">

      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-bold text-white"
      >
        AI Interview Agent
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-8">

        <Link
          to="/"
          className="text-gray-300 transition hover:text-white"
        >
          Home
        </Link>

        <a
          href="#features"
          className="text-gray-300 transition hover:text-white"
        >
          Features
        </a>

        <a
          href="#about"
          className="text-gray-300 transition hover:text-white"
        >
          About
        </a>

      </div>

      {/* Auth Buttons */}
      <div className="flex items-center gap-4">

        <Link
          to="/login"
          className="rounded-lg border border-slate-700 px-5 py-2 text-white transition hover:border-blue-500"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
        >
          Register
        </Link>

      </div>

    </nav>
  );
};

export default Navbar;