const navLinkClass =
  "inline-flex min-h-11 items-center rounded-xl border-2 border-transparent px-2.5 text-sm hover:border-violet-950 hover:bg-violet-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 aria-[current=page]:border-violet-950 aria-[current=page]:bg-violet-200 sm:px-4 sm:text-base";

const Navbar = ({ isCartOpen, setIsCartOpen }) => {
  return (
    <header id="home" className="px-4 py-5 sm:px-8">
      <nav
        aria-label="Main navigation"
        className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-3 rounded-3xl border-[3px] border-violet-950 bg-amber-50 px-4 py-3 font-bold text-violet-950 shadow-[5px_6px_0_#a78bfa] sm:grid-cols-[1fr_auto_1fr] sm:px-6"
      >
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 justify-self-start rounded-lg text-xl font-black tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700"
        >
          <span
            aria-hidden="true"
            className="relative size-10 shrink-0 -rotate-12 rounded-full border-2 border-violet-950 bg-violet-200 shadow-[2px_2px_0_#2e1065]"
          >
            <span className="absolute top-2.5 left-2.5 h-1.5 w-1 rounded-full bg-violet-950 shadow-[12px_0_0_#2e1065]" />
            <span className="absolute top-4 left-1/2 h-2 w-3.5 -translate-x-1/2 rounded-b-full border-b-2 border-violet-950" />
          </span>
          Doodle
        </a>

        <div className="col-span-2 row-start-2 flex flex-wrap justify-center gap-1 sm:col-span-1 sm:col-start-2 sm:row-start-1">
          <a
            onClick={() => setIsCartOpen(false)}
            href="#home"
            aria-current={!isCartOpen ? "page" : undefined}
            className={navLinkClass}
          >
            Home
          </a>
          <a
            onClick={() => setIsCartOpen(true)}
            href="#cart"
            aria-current={isCartOpen ? "page" : undefined}
            className={navLinkClass}
          >
            Cart
          </a>
          <a href="#contact" className={navLinkClass}>
            Contact Us
          </a>
        </div>

        <a
          href="#login"
          className="col-start-2 row-start-1 inline-flex min-h-11 items-center justify-self-end rounded-xl border-2 border-violet-950 bg-amber-300 px-4 shadow-[3px_3px_0_#2e1065] hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 active:translate-x-px active:translate-y-px active:shadow-[2px_2px_0_#2e1065] sm:col-start-3"
        >
          Login
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
