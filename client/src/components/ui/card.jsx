const Card = ({ children }) => {
  return (
    <div
      className="
        w-full
        max-w-md
        rounded-3xl
        border
        border-slate-700/50
        bg-slate-900/70
        p-8
        backdrop-blur-xl
        shadow-2xl
        shadow-blue-900/20
      "
    >
      {children}
    </div>
  );
};

export default Card;