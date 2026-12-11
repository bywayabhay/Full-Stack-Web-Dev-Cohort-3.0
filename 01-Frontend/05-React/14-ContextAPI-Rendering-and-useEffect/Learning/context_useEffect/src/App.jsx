import { useEffect, useState } from "react";
import About from "./components/About";
import Home from "./components/Home";

const App = () => {
  const [count, setCount] = useState(0);
  const [showAbout, setShowAbout] = useState(false);

  const page = showAbout ? "About" : "Home";

  useEffect(() => {
    console.log("App mounted.");
  }, []);

  // Runs on mount and whenever the selected page changes.
  useEffect(() => {
    console.log(`[page] effect: ${page}`);
  }, [page]);

  return (
    <main className="min-h-screen bg-black p-6 text-white">
      <h1 className="text-2xl font-bold">Number is: {count}</h1>
      <button
        type="button"
        aria-label="Add"
        onClick={() => setCount((previousCount) => previousCount + 1)}
        className="mt-3 inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-indigo-600 text-2xl leading-none font-semibold text-white hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400 active:bg-indigo-700"
      >
        +
      </button>

      <div className="mt-6">
        <button
          type="button"
          onClick={() => setShowAbout((previousShowAbout) => !previousShowAbout)}
          className="cursor-pointer rounded-lg border border-indigo-400 px-4 py-2 font-semibold hover:bg-indigo-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
        >
          {showAbout ? "Switch to Home" : "Switch to About"}
        </button>

        {showAbout ? <About /> : <Home />}
      </div>
    </main>
  );
};

export default App;
