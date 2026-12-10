# LS_CRUD

A React user directory for practicing create, read, update, and delete operations with browser local storage. The app uses Vite, Tailwind CSS, and React Hook Form.

## Run locally

From the `LS_CRUD` folder, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to generate a production build.

## Use the directory

- Select **Create user** to enter a name, email, phone number, and optional profile image URL. The form shows inline errors for invalid names, emails, and phone numbers with fewer or more than 10 characters.
- Select **Home** to see the saved users. Cards show the profile image or the user's initial.
- Select **Update** to open the form with the user's current details, or **Delete** to remove the user.

## How persistence works

`src/App.jsx` holds the user list in React state and writes the updated array to the `users` local storage key after each create, update, or delete. On startup, it loads that array and falls back to an empty list if the saved value is missing or invalid. Records persist across reloads in the same browser profile and origin.
