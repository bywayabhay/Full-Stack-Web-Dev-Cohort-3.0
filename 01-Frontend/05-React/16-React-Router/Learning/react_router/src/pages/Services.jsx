import { Link, Outlet, useNavigate } from "react-router";

const Services = () => {
  const navigate = useNavigate();
  return (
    <section className="min-h-screen">
      <h1>You’re in the Services section.</h1>
      <button
        type="button"
        onClick={() => navigate("/services/demo")}
        className="my-3 inline-flex min-h-11 cursor-pointer items-center rounded-[1.1rem_0.85rem_1rem_0.8rem] bg-[#bdcea1] px-5 py-2 text-sm font-semibold text-[#263429] motion-safe:transition-colors hover:bg-[#d1dfb8] active:bg-[#a8bc89] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bdcea1]"
      >
        Go To Demo
      </button>
      <Outlet />
    </section>
  );
};

export default Services;
