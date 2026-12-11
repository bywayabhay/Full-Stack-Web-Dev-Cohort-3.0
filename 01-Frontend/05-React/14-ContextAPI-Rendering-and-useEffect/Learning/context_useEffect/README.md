# React learning notes: Context, rendering, and useEffect

This project explores how React starts an app, renders function components, shares state through Context, and runs effects. The **+** button updates a counter, and the page switch alternates between **Home** and **About**. The browser console shows which effects run after each update.

## 1. Run the project

From this directory, run:

```sh
npm install
npm run dev
```

Open the local address Vite prints. Run `npm run build` to produce a production build in `dist/`, or `npm run preview` to serve that build locally. `npm run lint` checks the source with ESLint.

| File | What it does |
| --- | --- |
| [index.html](index.html) | Defines the root DOM element and loads the JavaScript entry point. |
| [src/main.jsx](src/main.jsx) | Imports the stylesheet and tells React to render `<App />` into the root element. |
| [src/App.jsx](src/App.jsx) | Defines the counter, page switch, and effects. |
| [src/context/MyContext.jsx](src/context/MyContext.jsx) | Defines the context and a provider with its own counter state for the Context exercise. |
| [src/components](src/components) | Contains the `Home`, `About`, and `Contact` function components used to observe rendering. |
| [vite.config.js](vite.config.js) | Registers the React and Tailwind CSS plugins. |
| [src/index.css](src/index.css) | Imports Tailwind CSS. |

## 2. From HTML to the component tree

```text
index.html
  ├── <div id="root"></div>
  └── loads src/main.jsx
        └── createRoot(...).render(<App />)
              └── App
                    ├── Heading with count
                    ├── + button
                    ├── Page switch
                    └── Home or About
```

A function component returns JSX that describes the UI. React treats capitalized tags like `<Contact />` as components and lowercase tags like `<button>` as browser elements. Use braces to embed JavaScript expressions in JSX, such as `{count}` in the heading or `{handleClick}` for an event handler. JSX comments use `{/* ... */}`. In the current entry point, `App` renders directly. `App` switches between `Home` and `About`.

Props pass values from a parent to a child. The `children` prop contains whatever JSX is placed between a component's opening and closing tags. The Context provider uses this prop to wrap the components that should receive its value.

## 3. Local state and the + button

```jsx
const [count, setCount] = useState(0);

// In the returned JSX
<h1>Number is: {count}</h1>
<button type="button" onClick={() => setCount((previousCount) => previousCount + 1)}>
  +
</button>
```

- `useState(0)` gives this mounted instance of `App` a counter with an initial value of zero.
- Array destructuring assigns the current value to `count` and the update function to `setCount`.
- Each render sees a snapshot of state. Calling the setter queues an update for a later render. Reading `count` immediately after calling the setter in the same handler still gives that handler's snapshot.
- The updater function receives the previous state in React's update queue. Use this form when calculating the next value from the previous one.
- `onClick` receives a function for React to call when the user clicks. The increment happens inside that function.

```text
Click + → queue increment → render App with the next count
                           → commit the changed heading to the DOM
```

## 4. Sharing state with Context

Context lets components read a value from the closest provider above them in the React tree. This is useful when several descendants need the same value and intermediate components would otherwise pass it through as props.

```text
ContextProvider owns [count, setCount]
  └── MyStore.Provider supplies { count, setCount }
        └── Descendant calls useContext(MyStore)
              └── Calling setCount updates the provider's state
                    └── Consumers receive the new context value
```

1. `createContext()` creates the context object exported as `MyStore`.
2. `ContextProvider` calls `useState(0)` and exposes `{ count, setCount }` through its provider's `value` prop.
3. A descendant imports both `useContext` and `MyStore`, then reads the value with `const { count, setCount } = useContext(MyStore)`.
4. A provider around `<App />` in `main.jsx` makes the value available to `App` and its descendants. A provider returned inside `App` around `<Home />` makes the value available to `Home` and its descendants. A context read inside `App` looks upward from `App`.

With the project's `createContext()` call, a consumer without a matching provider receives `undefined`. Wrap the consumer before destructuring the value. Each provider instance owns its own counter. The current counter belongs to `App`, so restoring a provider alone would leave the counter local until you change where `App` gets `count` and `setCount`.

## 5. Mounting, updating, and unmounting

```text
MOUNT
  React calls the component → commits DOM nodes → runs effect setup
                                    |
                                    v
UPDATE  ← state update, parent render, or changed context
  React calculates JSX again → commits any necessary DOM changes
                                    |
                                    ├── Effect needs to rerun
                                    |     old cleanup → new setup
                                    └── Effect can stay active
                                    |
                                    v
UNMOUNT
  React removes the component → runs its last effect cleanup
```

- **Render** means React calls a component to calculate JSX. Keep the calculation pure. React can call the function again without changing the DOM.
- **Commit** means React applies the changes required to make the DOM match the rendered UI. A counter update can change the heading text while keeping the same button element.
- **Unmount** happens when React removes a component from the tree. If that component mounts again, its own state initializes again and its mount effect runs again. Switching pages unmounts `Home` or `About`. The counter stays in `App`, which remains mounted.
- A log in a component body records a render attempt. A log inside effect setup shows that React reached setup after a commit. `Home` logs in its function body, `App` logs from its effects, and `About` logs from the interval callback.

### From the boolean toggle to Home and About

The first toggle exercise used `isOn` and `useEffect(..., [isOn])`. Turning it on rendered `Home` conditionally. The same idea now switches between two components:

```jsx
const [showAbout, setShowAbout] = useState(false);
const page = showAbout ? "About" : "Home";

// The button flips the current boolean.
const switchPage = () => setShowAbout((previous) => !previous);

// In the returned JSX
{showAbout ? <About /> : <Home />}
```

The click handler updates state. React renders the selected component, unmounts the previous one, and then runs the effects scheduled by that commit. The derived `page` value comes from `showAbout`, so it needs no separate state.

## 6. useEffect, dependencies, and cleanup

The first argument to `useEffect` is the setup function. The optional second argument is the **dependency array**. The first effect in `App.jsx` passes an empty array, so its setup logs on mount:

```jsx
useEffect(() => {
  console.log("App mounted.");
}, []);
```

| Effect call | When setup runs |
| --- | --- |
| `useEffect(setup)` | After every commit of this component. |
| `useEffect(setup, [])` | Once per mount in normal production behavior. Subsequent renders leave this effect alone. |
| `useEffect(setup, [page])` | After mount and after commits where the selected page changed. |

When an effect reads reactive values such as props or state, include those dependencies. React compares each dependency with its previous value using `Object.is`. Call hooks at the top level of the component so React can match calls across renders.

### Once per mount and when a dependency changes

- **`[]` means there are no dependencies.** React runs setup after the component first mounts. The component can still render again when state changes. In this app, clicking **+** updates the heading and switching pages updates the content, while the mount-only effect stays quiet. If the component is unmounted and mounted again, setup runs for that new mount. Development Strict Mode can also run an extra setup and cleanup cycle.
- **`[page]` means the effect depends on the selected page.** Setup runs after the initial mount and after a commit where `page` changes between `"Home"` and `"About"`. Clicking **+** re-renders the counter while leaving the page dependency unchanged.

The sequence is **state update → component render → commit → effect setup if scheduled**. The dependency array controls the last step.

```jsx
useEffect(() => {
  console.log(`[page] effect: ${page}`);
}, [page]);
```

### Memory leaks and the cleanup function

`App` uses `showAbout` to render one page at a time. The effect in [About.jsx](src/components/About.jsx) starts an interval on mount and returns a cleanup function. React calls that function when you switch to Home and About unmounts.

```jsx
useEffect(() => {
  const intervalId = setInterval(() => {
    console.log(`About timer #${intervalId} tick.`);
  }, 1000);

  return () => clearInterval(intervalId);
}, []);
```

```text
Home → Switch to About → About mounts → interval logs once per second
About → Switch to Home → About unmounts → cleanup clears the interval
Home → Switch to About → fresh About instance → new interval starts
```

A memory leak occurs when the app keeps resources alive after it has finished using them. An active browser timer retains its callback and any values the callback captures. In the leak exercise, temporarily commenting out the return line made the old timer ID keep logging after switching to Home. Opening About again added another timer. Reloading cleared the leftover intervals.

`setInterval` returns the ID of the timer it started. The returned cleanup function captures that ID so `clearInterval` stops the correct timer. Return the function itself so React can call it later. React calls an existing cleanup before the next setup when dependencies change, and on unmount. About uses `[]`, so switching away from About is what triggers its cleanup during normal use.

The counter's update belongs in the click handler because the click is what causes it. If Strict Mode is enabled at the root, React can run an extra development-only render and an extra effect setup → cleanup → setup sequence to help surface problems.

## 7. Styling the counter

Tailwind utility classes in JSX go in `className`. The app wrapper uses `min-h-screen bg-black p-6 text-white` for a viewport-height black background, padding, and white text. The button uses `size-11`, `rounded-full`, and `inline-flex items-center justify-center` to make a round target with a centered plus sign. It has separate hover, pressed, and keyboard-focus styles. The visible symbol is `+` and `aria-label="Add"` gives the button a descriptive accessible name.

## 8. Compare the effects in the browser

1. Open DevTools Console and reload. Home opens first, and App logs its mount and initial page.
2. Click **+**. The count increases without another page effect log.
3. Click **Switch to About**. Watch the timer logs in the console.
4. Click **Switch to Home**. About unmounts and its timer logs stop.
5. Visit About again. A new interval starts and logs with a new timer ID.

## React references

- [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot)
- [Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context)
- [Render and Commit](https://react.dev/learn/render-and-commit)
- [useEffect](https://react.dev/reference/react/useEffect)
