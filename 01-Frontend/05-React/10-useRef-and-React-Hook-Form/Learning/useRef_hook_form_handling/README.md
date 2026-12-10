# React forms with useRef and React Hook Form

I built two small forms to practice collecting input in React. In the product form, I used `useRef` to read values from the input elements when the form submits. In the anime watchlist, I used React Hook Form to collect the values for me.

## What I learned

- `register("AnimeTitle")` connects an input to React Hook Form. The string I pass to `register` becomes the key in the submitted data.
- `handleSubmit(formSumbit)` wraps my callback and passes it the collected values when the form submits successfully.
- `reset()` runs after I log the values and restores the form to its initial state.
- An input's `id` connects it to a label through `htmlFor`. React Hook Form uses the input's `name` to track its value.

## The issue I ran into

I entered values, clicked Submit, and the console output did not contain the values I expected. I had given the same input two names:

```jsx
<input {...register("AnimeTitle")} id="title" name="title" />
```

The spread already sets `name` to `AnimeTitle`. JSX applies props from left to right, so the later `name="title"` replaced it. When I typed, the input reported changes under `title`, while React Hook Form was tracking `AnimeTitle`.

## How I fixed it

I removed the separate `name` prop from each field and let `register()` supply it. I kept the `id` so the label still works.

```jsx
<label htmlFor="title">Anime title</label>
<input id="title" {...register("AnimeTitle")} required />
```

With this setup, typing `Naruto` and clicking Submit gives me `AnimeTitle: "Naruto"` in the logged object. I also learned to distinguish missing field values from a submit callback that never runs. Leaving the title empty triggers the browser's `required` check and stops submission before the callback.

## Run the exercise

```sh
npm ci
npm run dev
```

Open the app and the browser console. Fill in the anime watchlist and click **Submit**. The callback logs the values under `AnimeTitle`, `WatchStatus`, `Genre`, `EpisodeCount`, and `Notes`, then resets the form.
