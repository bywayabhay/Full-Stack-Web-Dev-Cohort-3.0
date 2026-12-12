function TaskCard({ task }) {
  return (
    <li className="rounded-2xl bg-neutral-900 p-5">
      <h2 className="text-xl font-bold">
        {task.title}
      </h2>

      <div className="mt-3 flex flex-wrap gap-2 text-sm font-bold text-black">
        <span
          className={`rounded-full px-3 py-1 capitalize ${
            task.priority === "high"
              ? "bg-pink-300"
              : task.priority === "medium"
                ? "bg-yellow-300"
                : "bg-sky-300"
          }`}
        >
          {task.priority} priority
        </span>

        <span
          className={`rounded-full px-3 py-1 ${
            task.completed ? "bg-lime-300" : "bg-violet-300"
          }`}
        >
          {task.completed ? "Done" : "Open"}
        </span>
      </div>
    </li>
  );
}

export default function Tasks({ tasks }) {
  return (
    <main className="mx-auto max-w-4xl bg-black px-6 py-10 text-white sm:py-16">
      <header className="flex items-center justify-between gap-4 rounded-3xl border-2 border-sky-300 p-6 shadow-[5px_5px_0_#7dd3fc] sm:p-10">
        <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
          Tasks
        </h1>

        <span
          aria-hidden="true"
          className="rotate-12 text-5xl leading-none text-sky-300"
        >
          ✦
        </span>
      </header>

      {tasks.length === 0 ? (
        <p className="mt-10 text-center text-gray-400">
          No tasks yet.
        </p>
      ) : (
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </ul>
      )}
    </main>
  );
}