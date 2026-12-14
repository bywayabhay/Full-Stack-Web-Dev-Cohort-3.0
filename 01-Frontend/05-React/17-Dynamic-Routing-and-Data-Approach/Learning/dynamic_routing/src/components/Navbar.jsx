import { useContext } from "react";
import { NavLink } from "react-router";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { totalItems } = useContext(CartContext);

  const getNavClass = ({ isActive }) => {
    return `block border-2 border-[#181818] ${
      isActive ? "bg-[#ffdf63]" : "bg-[#fffdf7]"
    } px-2 py-2 shadow-[2px_2px_0_#181818] sm:px-4`;
  };
  return (
    <div className="mx-auto grid max-w-5xl grid-cols-[1fr_auto] items-center gap-4 border-3 border-[#181818] bg-[#fffdf7] p-3 shadow-[5px_5px_0_#181818] sm:grid-cols-[1fr_auto_1fr] sm:px-5">
      <div className="flex items-center gap-3 justify-self-start text-xl font-black uppercase tracking-tight">
        <span
          aria-hidden="true"
          className="grid size-10 place-items-center border-2 border-[#181818] bg-[#a9bdff] shadow-[2px_2px_0_#181818]"
        >
          <span className="size-4 border-r-4 border-b-4 border-[#181818]" />
        </span>
        Route
      </div>

      <nav aria-label="Main navigation" className="col-span-2 row-start-2 sm:col-span-1 sm:col-start-2 sm:row-start-1">
        <ul className="grid grid-cols-3 gap-2 text-center font-mono text-xs font-bold uppercase sm:gap-3 sm:text-sm">
          <li>
            <NavLink to="/" className={getNavClass}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" className={getNavClass}>
              About
            </NavLink>
          </li>

          <li>
            <NavLink to="/products" className={getNavClass}>
              Products
            </NavLink>
          </li>
        </ul>
      </nav>

      <NavLink
        to="/cart"
        className="col-start-2 row-start-1 justify-self-end border-2 border-[#181818] bg-[#a9bdff] px-3 py-2 font-mono text-xs font-bold uppercase shadow-[2px_2px_0_#181818] hover:bg-[#c3d0ff] aria-[current=page]:bg-[#ffdf63] sm:col-start-3 sm:text-sm"
      >
        Cart ({totalItems})
      </NavLink>
    </div>
  );
};

export default Navbar;
