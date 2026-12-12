export default function Navbar({ isTasksPageVisible, setIsTasksPageVisible }) {
  return (
    <nav
      aria-label="Main navigation"
      className="flex flex-wrap items-center gap-5 border-b-2 border-white/20 bg-black px-5 py-4"
    >
      <span className="-rotate-3 rounded-xl border-2 border-black bg-violet-300 px-3 py-1 text-xl font-black tracking-tight text-black shadow-[3px_3px_0_#fff]">
        LifeHub
      </span>

      <ul className="flex flex-wrap gap-3 text-sm font-bold">
        <li>
          <button
            onClick={() => setIsTasksPageVisible(false)}
            type="button"
            aria-current={isTasksPageVisible ? undefined : "page"}
            className="min-h-11 cursor-pointer rounded-lg border-2 border-lime-300 px-3 text-lime-300 hover:bg-lime-200 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:translate-y-0.5 aria-[current=page]:bg-lime-300 aria-[current=page]:text-black aria-[current=page]:shadow-[3px_3px_0_#fff]"
          >
            Dashboard
          </button>
        </li>
        <li>
          <button
            onClick={() => setIsTasksPageVisible(true)}
            type="button"
            aria-current={isTasksPageVisible ? "page" : undefined}
            className="min-h-11 cursor-pointer rounded-lg border-2 border-sky-300 px-3 text-sky-300 hover:bg-sky-300 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:translate-y-0.5 aria-[current=page]:bg-sky-300 aria-[current=page]:text-black aria-[current=page]:shadow-[3px_3px_0_#fff]"
          >
            Tasks
          </button>
        </li>
        <li>
          <button
            type="button"
            disabled
            className="min-h-11 rounded-lg border-2 border-pink-300 px-3 text-pink-300 opacity-60"
          >
            Notes
          </button>
        </li>
      </ul>
    </nav>
  );
}
