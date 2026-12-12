import StatCard from "./StatCard.jsx";

export default function Dashboard({ visits, setVisits }) {
  // console.log(`Dashboard rendering...`);

  return (
    <main className="mx-auto max-w-4xl px-6 py-10 text-white sm:py-16">
      <header className="flex items-center justify-between gap-4 rounded-3xl border-2 border-violet-300 p-6 shadow-[5px_5px_0_#c4b5fd] sm:p-10">
        <div>
          <p className="mb-2 text-sm font-bold text-violet-300">
            Welcome to LifeHub
          </p>
          <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
            Your dashboard
          </h1>
        </div>
        <span
          aria-hidden="true"
          className="hidden rotate-12 text-7xl leading-none text-lime-300 sm:block"
        >
          ✦
        </span>
      </header>

      <div className="mt-4 grid max-w-md gap-5 sm:grid-cols-2">
          <StatCard label="Tasks" value={2}>
            <p className="mt-2 text-sm text-gray-400">
              Total tasks created
            </p>
          </StatCard>

          <StatCard label="Completed" value={1}>
            <p className="mt-2 text-sm text-gray-400">
              Successfully completed
            </p>
          </StatCard>
        </div>

      <section
        className="mt-10 border-t border-white/20 pt-6"
        aria-labelledby="focus-starts"
      >
        <h2 id="focus-starts" className="text-xl font-bold">
          Focus starts
        </h2>
        <p
          className="mt-2 text-4xl font-black text-violet-300"
          aria-live="polite"
        >
          {visits}
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setVisits((prev) => prev + 1)}
            className="cursor-pointer rounded-lg bg-violet-300 px-4 py-2 font-bold text-black hover:bg-violet-200"
          >
            Increment
          </button>
          <button
            type="button"
            onClick={() => setVisits(0)}
            className="cursor-pointer rounded-lg border-2 border-violet-300 px-4 py-2 font-bold text-violet-300 hover:bg-violet-300/15"
          >
            Reset
          </button>
        </div>
      </section>
    </main>
  );
}
