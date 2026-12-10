# React Hook Form user directory

I built a small user directory to practice form validation and see how submitted data moves between React components.

## What I built

- A black Tailwind UI with separate `Navbar`, `Form`, and `UserCard` components.
- A form for name, email, phone, and an optional profile image URL.
- One view at a time. Home shows the user cards, and Create user opens the form.
- An Update button that opens the same form with the selected user's details already filled in.

## What I learned

- `register()` connects an input to React Hook Form. I used it to add required rules, name and email patterns, and phone length checks.
- `handleSubmit()` calls my submit handler after validation passes. The submit button needs `type="submit"` to trigger the form's `onSubmit`.
- `formState.errors` gives me the validation messages. I render each message in a `<p>` below its input.
- `defaultValues` fills in the form when it opens. In update mode I pass the selected user. In create mode I use sample values. I learned that calling `reset()` restores those defaults, so a successful create looked like nothing happened while the form stayed open.
- `users` is an array. I use `users.map()` to pass each user to a separate card, where the image source comes from `user.image`.

## My workflow

1. I built the navbar, form, and a hardcoded user card first so I could focus on the layout.
2. I added a `useState` toggle in `App.jsx` to switch between the form and the cards.
3. I registered the inputs, added validation, and used the browser console to check the submitted data.
4. I stored submitted users in `App.jsx` and rendered a card for each one. After creating a user, I return to the card view to see the result.
5. For editing, I save the clicked user in `editingUser`, open the form with their details, and use `.map()` to replace that user's entry when I save.

The directory stores users in React state, so reloading the page clears the list. The Delete button is currently a placeholder.

## Run locally

```sh
npm ci
npm run dev
```
