const navItems = ["Home", "About", "Contact"];

const Navbar = () => {
  return (
    <nav
      aria-label="Main navigation"
      className="mx-auto grid max-w-5xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:grid-cols-[1fr_auto_1fr] sm:px-4"
    >
      <img
        className="size-10 rounded-xl bg-slate-100 object-cover ring-1 ring-slate-200"
        width={40}
        height={40}
        src="https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg"
        alt="Logo"
      />

      <ul className="col-span-2 col-start-1 row-start-2 flex justify-center gap-1 rounded-xl bg-slate-100 p-1 sm:col-span-1 sm:col-start-2 sm:row-start-1">
        {navItems.map((item) => (
          <li key={item}>
            <button
              type="button"
              className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-white hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-indigo-600 sm:px-4"
            >
              {item}
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="col-start-2 row-start-1 inline-flex cursor-pointer items-center gap-2 justify-self-end whitespace-nowrap rounded-xl bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:col-start-3"
      >
        <span aria-hidden="true" className="text-lg leading-none">+</span>
        Create User
      </button>
    </nav>
  );
};

export default Navbar;
