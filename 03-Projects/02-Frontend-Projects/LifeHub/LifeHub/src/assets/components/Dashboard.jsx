import StatCard from "./StatCard.jsx";

export default function Dashboard({ tasks }) {
  const totalTask = tasks.length;
  const completedTask = tasks.filter((task) => task.completed).length;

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
          <StatCard label="Tasks" value={totalTask}>
            <p className="mt-2 text-sm text-gray-400">
              Total tasks created
            </p>
          </StatCard>

          <StatCard label="Completed" value={completedTask}>
            <p className="mt-2 text-sm text-gray-400">
              Successfully completed
            </p>
          </StatCard>
        </div>
    </main>
  );
}
