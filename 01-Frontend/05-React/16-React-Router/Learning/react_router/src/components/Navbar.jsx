import { NavLink } from "react-router";
import { pageRoutes } from "../routes/pageRoutes";

const Navbar = () => {
  return (
    <nav
      aria-label="Main navigation"
      className="mx-auto my-6 flex w-[calc(100%_-_2rem)] max-w-[68rem] flex-wrap items-center justify-between gap-x-8 gap-y-3 rounded-[2.2rem_1.5rem_2rem_1.6rem] border border-[#596b53] bg-[linear-gradient(112deg,#354638,#29382f_68%)] px-4 py-3 text-[#e6e8da] shadow-lg shadow-black/20 sm:px-5"
    >
      <div className="flex items-center gap-3 font-serif text-xl font-bold">
        <span
          aria-hidden="true"
          className="grid size-10 place-items-center rounded-[48%_56%_45%_55%] bg-[#bdcea1]"
        >
          <span className="h-[1.15rem] w-3.5 rotate-12 rounded-[90%_0_90%_15%] bg-[linear-gradient(120deg,#405742_48%,#7b9567_51%,#405742_56%)]" />
        </span>
        React Router
      </div>

      <ul className="grid w-full grid-cols-2 gap-1 rounded-[1.4rem_1.6rem_1.25rem_1.55rem] border border-[#53634f] bg-[#202e25] p-1.5 sm:flex sm:w-auto sm:flex-wrap">
        {pageRoutes.map(({ path, name }) => (
          <li key={path}>
            <NavLink
              to={path}
              className="block rounded-[1.1rem_0.85rem_1rem_0.8rem] px-3 py-2 text-center text-sm font-medium text-[#d6dfce] motion-safe:transition-colors hover:bg-[#344537] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bdcea1] aria-[current=page]:bg-[#bdcea1] aria-[current=page]:text-[#263429] sm:px-4"
            >
              {name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
