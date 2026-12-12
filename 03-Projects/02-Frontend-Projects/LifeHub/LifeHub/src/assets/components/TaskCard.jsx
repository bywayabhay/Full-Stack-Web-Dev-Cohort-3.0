const priorityColors = {
  low: "bg-sky-300",
  medium: "bg-yellow-300",
  high: "bg-red-400",
};

export default function TaskCard({ task }) {
  const priorityColor = priorityColors[task.priority] ?? "bg-neutral-300";

  return (
    <li className="rounded-2xl border-2 border-violet-300 bg-black p-5 text-white shadow-[4px_4px_0_#c4b5fd]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="text-xl font-black tracking-tight wrap-break-word">{task.title}</h2>
        <span className={`rotate-2 rounded-full border-2 border-black px-3 py-1 text-sm font-bold text-black capitalize shadow-[2px_2px_0_#fff] ${priorityColor}`}>
          {task.priority} priority
        </span>
      </div>

      {task.description && (
        <p className="mt-3 whitespace-pre-wrap wrap-break-word text-sm text-neutral-300">{task.description}</p>
      )}
      <p className="mt-3 text-sm font-bold text-violet-300">{task.completed ? "Done" : "Open"}</p>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          className="min-h-11 cursor-pointer rounded-lg border-2 border-sky-300 px-3 text-sm font-bold text-sky-300 hover:bg-sky-300 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
        >
          Update
        </button>
        <button
          type="button"
          className="min-h-11 cursor-pointer rounded-lg border-2 border-pink-300 px-3 text-sm font-bold text-pink-300 hover:bg-pink-300 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-300"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
