const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-8 py-8 text-gray-400 md:flex-row">

        <div>
          <h2 className="text-xl font-bold text-white">
            AI Interview Agent
          </h2>

          <p className="mt-2 text-sm">
            Crack Technical & HR Interviews with AI.
          </p>
        </div>

        <div className="flex gap-6 text-sm">

          <a href="#features" className="hover:text-blue-500">
            Features
          </a>

          <a href="#about" className="hover:text-blue-500">
            About
          </a>

          <a href="#" className="hover:text-blue-500">
            Contact
          </a>

        </div>

      </div>

      <div className="border-t border-slate-800 py-4 text-center text-sm text-gray-500">
        © 2026 AI Interview Agent. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;