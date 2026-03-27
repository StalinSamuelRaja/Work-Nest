import Footer from "./Footer";

const AuthShell = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_10%_10%,_rgba(20,184,166,0.26),_transparent_34%),radial-gradient(circle_at_90%_20%,_rgba(251,191,36,0.25),_transparent_30%),linear-gradient(180deg,_#f8fafc_0%,_#ecfeff_45%,_#f8fafc_100%)] px-4 py-8 sm:px-6">
      <main className="mx-auto flex w-full max-w-6xl flex-col justify-center">
        <section className="grid overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 shadow-[0_30px_90px_rgba(15,23,42,0.2)] backdrop-blur-xl lg:grid-cols-[1fr_1.1fr]">
          <aside className="hidden bg-slate-950 px-8 py-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-300">
                WorkNest
              </p>
              <h1 className="mt-4 text-4xl font-black leading-tight">
                Focus your day.
                <br />
                Finish with confidence.
              </h1>
              <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
                A calm workspace for planning tasks, tracking progress, and keeping
                your team aligned.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 text-sm text-slate-200">
              Keep your priorities visible and your workload under control.
            </div>
          </aside>

          <div className="px-5 py-8 sm:px-8 sm:py-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-600">
              Welcome
            </p>
            <h2 className="mt-2 text-3xl font-black text-slate-950 sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">{subtitle}</p>

            <div className="mt-8">{children}</div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default AuthShell;
