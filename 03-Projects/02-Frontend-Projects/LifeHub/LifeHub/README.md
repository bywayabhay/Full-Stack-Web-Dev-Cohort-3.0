# LifeHub

LifeHub is a React practice project built with Vite, Tailwind CSS, and React Hook Form. The app uses a black background, colorful buttons, and cartoon-style accents for its Dashboard and Tasks screens.

I'm using the [LifeHub React Practice Workbook](../LifeHub_React_Practice_Workbook.html) to build the app one exercise at a time. Open the local HTML file in a browser to follow the implementation steps, hints, and quick checks. The current app covers exercises 01–04, from the app shell through validated task creation.

## What I built

- Created a responsive navbar and used React state to switch between Dashboard and Tasks. The active button follows the current page. Notes is a placeholder for a later exercise.
- Practiced `useState` with a focus counter, then removed the counter after completing the exercise.
- Built a reusable `StatCard` that accepts `label`, `value`, and optional `children`. The Dashboard uses it to show the total number of tasks and how many are complete.
- Started with example data to practice rendering lists, then removed the seed file. `App` now starts with an empty task array and shares it with Dashboard and Tasks.
- Built a task form with a required title, an optional description, and a priority that defaults to Medium. React Hook Form rejects whitespace-only titles and clears the form after a valid submission.
- Rendered one `TaskCard` per task with `map()` and `task.id` as the React key. Each card shows its title, optional description, priority, and Open or Done status. Low priority is blue, Medium is yellow, and High is red.
- Added Update and Delete buttons to the cards as UI for a later exercise. Tasks live in memory for this milestone, so a refresh clears them.

## Run locally

With Node.js 22.12+ or a newer LTS release and npm installed, run these commands in this folder and open the local URL printed by Vite.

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

## How adding a task works

1. `TaskForm` registers the fields with React Hook Form. `handleSubmit` runs the validation and calls `onCreateTask` with valid input.
2. `Tasks` trims the title and description, generates a unique ID and timestamp, and creates the record with `completed: false` and `projectId: null`.
3. The functional update `setTasks(previousTasks => [...previousTasks, newTask])` appends the record to the array owned by `App`.
4. `Tasks` renders the new card immediately. When you switch to Dashboard, the total reflects the new task and the completed count stays the same.

To check the flow, open Tasks and confirm the empty message appears. Try a whitespace-only title, then add two valid tasks with different priorities. Check that both cards appear, the draft clears after each valid submission, and Dashboard shows **2 tasks** and **0 completed**. Refresh to check that the list starts empty again.

## What I learned about state

- The form draft belongs in `TaskForm` because it only matters while editing the inputs. Submitted tasks belong in `App` because both Tasks and Dashboard need them. That lets me switch pages and keep the same tasks during the session.
- A functional state update receives the latest array. Building a new array with spread preserves earlier tasks and keeps the data shape compatible with `map()` and `filter()`.
- A task ID identifies the same record across renders. It works as both the React key and the identifier a future edit, completion, or delete handler will receive.
- Dashboard totals are derived from the task array. Computing them when Dashboard renders means a task action only needs to update the task itself.

## Next workbook exercises

1. **Exercise 05, toggle and delete.** Add `toggleTask(id)` and `deleteTask(id)` in `Tasks.jsx`. Use the functional setter with `map()` to flip `completed` on the matching task and `filter()` to remove the matching ID. Pass the handlers to `TaskCard` and call them when the user clicks. Keep Update for the editing exercise.
2. **Verify exercise 05.** Create two tasks, complete the first, and check that Dashboard shows two total and one completed. Delete the completed task and check for one total and zero completed. Delete the last task and confirm the empty message and zero counts.
3. **Exercises 06–07, find and edit tasks.** Keep search and filter controls local to the Tasks screen and derive the visible list from the full array. Reuse `TaskForm` for edits and update the record with the matching ID.
4. **Exercise 11, persist tasks.** Load saved tasks when initializing state and write changes to `localStorage`. Then verify that a refresh restores tasks, including completion status, and that malformed saved data falls back to an empty list.

## Mistakes and fixes

| What went wrong | What fixed it |
| --- | --- |
| The focus counter rendered a hardcoded `0`, so clicking Increment appeared to do nothing. | Rendered the state in JSX with `{visits}`. The counter was later removed after the practice exercise. |
| Both navbar buttons toggled the same boolean, so clicking the current page could open the other page. | Set the intended value in each handler and used that value to indicate the active page. |
| The title label used `htmlFor="task-title"` while the input ID was `task-tile`. | Matched the label and input IDs so clicking the label focuses the field. |
| The Tasks screen mounted an empty `TaskForm` during the component split, leaving the page blank. | Put the input controls in `TaskForm.jsx` and rendered the form and task list together in `Tasks.jsx`. |
| The submit handler used `{ ...previousTasks, data }`, which turned the array into an object and broke `.map()` and `.filter()`. | Kept a single `tasks` array in `App` and appended each new record with `[...previousTasks, newTask]`. |
| One placeholder card received the whole collection, so it could not show an individual task’s title and priority. | Mapped the collection to cards and passed one record to each `TaskCard`. |
| The form used sample text as its default title and description, so resetting brought that text back. | Made both defaults empty strings and kept Medium as the default priority. |
