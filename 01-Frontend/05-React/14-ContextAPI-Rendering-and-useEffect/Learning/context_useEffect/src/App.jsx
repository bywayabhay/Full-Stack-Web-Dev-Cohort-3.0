import { useEffect, useState } from "react";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import { useContext } from "react";
import { ContextProvider, MyStore } from "./context/MyContext";

const App = () => {
  const [count, setCount] = useState(0);
  const [isOn, setIsOn] = useState(false);

  useEffect(() => {
    console.log("App mounted. Running useEffect.");
  }, [isOn]);

  // Setup runs on mount and after a commit where isOn changed.
  // Updating count still renders App, but it does not rerun this effect.
  useEffect(() => {
    console.log(`[isOn] effect: toggle is ${isOn ? "on" : "off"}.`);
  }, [isOn]);

  return (
    <div className="min-h-screen bg-black p-6 text-white">
      <h1 className="font-bold text-2xl">Number is: {count}</h1>
      <button
        onClick={() => setCount((previousCount) => previousCount + 1)}
        type="button"
        aria-label="Add"
        className="mt-3 inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-indigo-600 text-2xl leading-none font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400 active:bg-indigo-700"
      >
        +
      </button>
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          aria-pressed={isOn}
          onClick={() => setIsOn((previousIsOn) => !previousIsOn)}
          className="cursor-pointer rounded-lg border border-indigo-400 px-4 py-2 font-semibold hover:bg-indigo-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400 aria-pressed:bg-indigo-600"
        >
          Toggle
        </button>
        <span>{isOn ? "On" : "Off"}</span>
      </div>
      {/* <ContextProvider> */}
      {/* </ContextProvider> */}

      {isOn && <Home />}
      {/* <About /> */}
      <Contact />
    </div>
  );
};

export default App;

/*
 * REACT FUNCTION COMPONENT LIFECYCLE
 *
 *  ┌───────────────────────┐
 *  │ MOUNT · First time    │
 *  └───────────┬───────────┘
 *              v
 *  main.jsx renders <App />
 *              |
 *              v
 *  RENDER  → React calls App() and its children to calculate the UI.
 *              |
 *              v
 *  COMMIT  → React adds the resulting DOM nodes to the page.
 *              |
 *              v
 *  EFFECT  → React runs the setup of any useEffect declared in App.
 *              |
 *              v
 *  ┌───────────────────────┐
 *  │ UPDATE · While mounted│ <─────────────────────────────────┐
 *  └───────────┬───────────┘                                   |
 *              v                                              |
 *  A state update, parent render, or change to consumed context |
 *  can cause React to render the component again.              |
 *              |                                              |
 *              v                                              |
 *  RENDER  → React calls App() to calculate the next UI.        |
 *              |                                              |
 *              v                                              |
 *  COMMIT  → React applies any necessary DOM changes.          |
 *              |                                              |
 *              v                                              |
 *  EFFECT  → If the effect needs to run again, React calls its   |
 *            previous cleanup, then runs setup with new values. |
 *              |                                              |
 *              ├───────────── Another update ─────────────────┘
 *              |
 *              v  React removes App from the tree
 *  ┌───────────────────────┐
 *  │ UNMOUNT · Removal     │
 *  └───────────┬───────────┘
 *              v
 *  COMMIT  → React removes App's DOM nodes.
 *              |
 *              v
 *  CLEANUP → React calls the last cleanup returned by each effect.
 *
 * HOW useEffect DEPENDENCIES CHANGE THE TIMELINE
 *
 *   useEffect(setup)          → Setup after every commit of this component.
 *   useEffect(setup, [])      → Setup after mounting, cleanup on unmount.
 *   useEffect(setup, [count]) → Setup after mounting and after any commit
 *                               where count changed (compared with Object.is).
 *
 *   If setup returns a function, React calls it before the next setup
 *   and on unmount. For example, a timer's setup can start an interval
 *   and its cleanup can clear that same interval.
 *
 * IN THIS APP
 *
 *   Clicking + updates App's local count state, triggering a render.
 *   React then commits the new count to the heading.
 *   App's useEffect has an empty dependency array, so its setup logs
 *   after mounting.
 *   The second effect depends on [isOn]. It logs the initial Off state
 *   after mounting and logs again when Toggle changes isOn.
 *   When isOn becomes true, App renders Home and React mounts it before
 *   the effect logs. When isOn becomes false, React unmounts Home.
 *   Clicking + changes count and renders App without rerunning either effect.
 *
 *   In development with Strict Mode enabled at the root, React may call
 *   the component body an extra time and run an extra setup → cleanup
 *   cycle before the first real effect setup.
 *
 *   https://react.dev/learn/render-and-commit
 *   https://react.dev/reference/react/useEffect
 */
