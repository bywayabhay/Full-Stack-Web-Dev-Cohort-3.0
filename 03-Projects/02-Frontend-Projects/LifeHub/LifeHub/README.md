# LifeHub

LifeHub is a React practice project built with Vite and Tailwind CSS. The app uses a black background, colorful buttons, and cartoon-style accents for its Dashboard and Tasks screens.

## What I built

- Created a responsive navbar and used React state to switch between Dashboard and Tasks. The active button follows the current page. Notes is a placeholder for a later exercise.
- Practiced `useState` with a focus counter, then removed the counter after completing the exercise.
- Built a reusable `StatCard` that accepts `label`, `value`, and optional `children`. The Dashboard uses it to show the total number of tasks and how many are complete.
- Added 25 sample tasks in [`src/data/seed.js`](src/data/seed.js), each with a stable ID. `App` initializes the task collection and passes the same array to Dashboard and Tasks.
- Rendered task cards with `map()` and used each task ID as its React key. Cards display the title, priority, and Open or Done status. An empty collection displays “No tasks yet.”

## Run locally

In this folder, run these commands and open the local URL printed by Vite.

```bash
npm ci
npm run dev
```

Use `npm run lint` to check the source and `npm run build` to create a production build.

## Task list practice checklist

1. Map over `tasks` in `Tasks.jsx`. Pass each record to `<TaskCard key={task.id} task={task} />`.
2. Use `task.completed ? "Done" : "Open"` for the status. Show “No tasks yet.” when `tasks.length` is zero.
3. In `Dashboard.jsx`, use `tasks.length` for the total and `tasks.filter(task => task.completed).length` for the completed count.
4. Open the Tasks page and inspect the browser console for React warnings about missing or duplicate keys.

## Try the shared task data

Open Dashboard and note the two counts. Go to Tasks to see the records behind them. Change a task’s `completed` value in `src/data/seed.js` and refresh. Its badge and the Dashboard’s completed count should both reflect the change.
