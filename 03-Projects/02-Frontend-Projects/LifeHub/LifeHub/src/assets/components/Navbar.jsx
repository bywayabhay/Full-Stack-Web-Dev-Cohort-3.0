export default function Navbar() {
  return (
    <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-5 border-b-2 border-white/20 bg-black px-5 py-4">
      <span className="-rotate-3 rounded-xl border-2 border-black bg-violet-300 px-3 py-1 text-xl font-black tracking-tight text-black shadow-[3px_3px_0_#fff]">
        LifeHub
      </span>

      <ul className="flex flex-wrap gap-3 text-sm font-bold">
        <li aria-current="page" className="rounded-lg border-2 border-black bg-lime-300 px-3 py-1 text-black shadow-[3px_3px_0_#fff]">
          Dashboard
        </li>
        <li className="rounded-lg border-2 border-sky-300 px-3 py-1 text-sky-300">Tasks</li>
        <li className="rounded-lg border-2 border-pink-300 px-3 py-1 text-pink-300">Notes</li>
      </ul>
    </nav>
  )
}
