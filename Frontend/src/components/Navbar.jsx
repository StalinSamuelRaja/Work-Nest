const Navbar = () => {
  return (
    <header className="sticky top-0 z-30 border-b border-white/50 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-600">
            WorkNest
          </p>
          <h1 className="mt-1 text-2xl font-black text-slate-950">
            Your task cockpit
          </h1>
        </div>

        <button
          className="btn rounded-2xl border-0 bg-slate-950 px-5 text-white shadow-none hover:bg-rose-500"
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
