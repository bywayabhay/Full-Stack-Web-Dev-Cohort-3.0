export default function Navbar({ showForm, onHome, onToggleForm }) {
  return (
    <header className="border-b border-zinc-800">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-2 font-semibold">
          <img src="https://vite.dev/logo-without-border.svg" alt="" width="24" height="24" className="size-6 shrink-0 object-contain" />
          <span>User Directory</span>
        </div>

        <ul className="flex flex-wrap items-center gap-4 text-sm">
          <li><a href="#home" onClick={onHome} className="text-zinc-300 hover:text-white">Home</a></li>
          <li className="text-zinc-300">About</li>
          <li className="text-zinc-300">Contact</li>
          <li>
            <button
              type="button"
              aria-pressed={showForm}
              onClick={onToggleForm}
              className="cursor-pointer rounded-lg bg-white px-3 py-2 font-medium text-black hover:bg-zinc-200"
            >
              Create user
            </button>
          </li>
        </ul>
      </nav>
    </header>
  )
}
