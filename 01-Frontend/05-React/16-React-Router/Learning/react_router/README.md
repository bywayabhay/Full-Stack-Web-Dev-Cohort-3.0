# React Router learning notes

## Declarative Mode

This project uses React Router's **Declarative Mode**. I wrap `<App />` in `<BrowserRouter>` and use `<Routes>` and `<Route>` in JSX to declare which page belongs to each URL. React Router matches the current URL and renders that page. The navbar uses `<NavLink>` to declare where each link goes. [React Router mode guide](https://reactrouter.com/start/modes#declarative) · [main.jsx](src/main.jsx) · [App.jsx](src/App.jsx) · [Navbar.jsx](src/components/Navbar.jsx)

## Preparing the pages

- Home, About, Services, and Contact each live in their own component in `src/pages`. The first version rendered all four in sequence so I could see the placeholder pages before adding routes. [App.jsx](src/App.jsx)
- The navbar started as a reusable component styled with Tailwind CSS utilities and plain text labels for Home, About, Services, and Contact. [Navbar.jsx](src/components/Navbar.jsx)
- `NotFound` is a standalone component that displays a 404 message. [NotFound.jsx](src/pages/NotFound.jsx)

## Adding `BrowserRouter`

- The entry point imports `BrowserRouter` from `react-router` and wraps `<App />` with it. This gives the app access to routing context. [main.jsx](src/main.jsx)

## Matching URLs to pages with `Routes` and `Route`

`App` now groups page routes inside `<Routes>`. Each `<Route>` pairs a URL `path` with the React `element` to render when that path matches. For example, `<Route path="/home" element={<Home />} />` renders the Home component at `/home`. [App.jsx](src/App.jsx)

| URL | Page component |
| --- | --- |
| `/home` | `Home` |
| `/about` | `About` |
| `/services` | `Services` |
| `/contact` | `Contact` |

`Navbar` sits outside `<Routes>` so it can stay visible as the page in `<main>` changes. With the four paths above, `/` and unmatched URLs leave the main area empty. [App.jsx](src/App.jsx)

## Generating routes with `map()`

The four top-level page routes live in a `pageRoutes` array. Each entry holds a `path` and an `element`. The first version of the route map rendered a single `<Route>` for each entry. [App.jsx](src/App.jsx)

```jsx
<Routes>
  {pageRoutes.map(({ path, element }) => (
    <Route key={path} path={path} element={element} />
  ))}
</Routes>
```

The callback destructures `path` and `element` from each entry. `key={path}` gives React a stable identifier for each item in the list. `path={path}` is the prop React Router uses to match the URL. To add another page route, I can add a new entry to the array.

## Sharing routes with `NavLink`

The shared array in `src/routes/pageRoutes.jsx` also stores a `name` for each page. `App` uses `path` and `element` to create routes. `Navbar` uses `path` as each `<NavLink>` destination and `name` as its visible label. [pageRoutes.jsx](src/routes/pageRoutes.jsx) · [App.jsx](src/App.jsx) · [Navbar.jsx](src/components/Navbar.jsx)

### Import errors after moving the array

After moving the route array to `src/routes`, `npm run build` reported `Could not resolve "./pages/Home"`. Relative imports start from the directory of the file containing the import. From `src/routes`, `./pages/Home` looks under `src/routes/pages`. `../pages/Home` goes up to `src` and then into `pages`. [pageRoutes.jsx](src/routes/pageRoutes.jsx)

| File | Fix applied |
| --- | --- |
| `src/routes/pageRoutes.jsx` | Changed all four page imports to start with `../pages/`. |
| `src/components/Navbar.jsx` | The shared route import uses `../routes/pageRoutes` because `components` and `routes` are sibling folders. |
| `src/App.jsx` | Imported the default export from `./components/Navbar` so `<Navbar />` refers to the component. |

## Styling the active navbar link

`NavLink` sets `aria-current="page"` on the active link. Tailwind's `aria-[current=page]:` variant uses that attribute to give the current page a sage background. Each link also has hover styling and a visible outline for keyboard focus. The link list uses two columns on narrow screens and a horizontal row when there is more room. [Navbar.jsx](src/components/Navbar.jsx)

## Nesting a child route under Services

I added a `children` array to the `/services` entry with `{ path: "demo", element: <ServiceDemo /> }`. In `App.jsx`, `children?.map()` passes each child `<Route>` inside its parent `<Route>`. The relative path `demo` combines with `/services` to match `/services/demo`. [pageRoutes.jsx](src/routes/pageRoutes.jsx) · [App.jsx](src/App.jsx) · [React Router nested routes](https://reactrouter.com/start/declarative/routing#nested-routes)

`Services` places `<Outlet />` below its heading and demo button. At `/services`, the outlet is empty. At `/services/demo`, the Services heading and button stay visible, and the outlet renders `ServiceDemo`. [Services.jsx](src/pages/Services.jsx) · [ServiceDemo.jsx](src/pages/ServiceDemo.jsx)

## Programmatic navigation with `useNavigate`

I replaced the demo link with a **Go To Demo** button. `useNavigate()` gives `Services` a `navigate` function. The button's click handler calls `navigate("/services/demo")` with the absolute URL path. [Services.jsx](src/pages/Services.jsx)

```jsx
const navigate = useNavigate();

<button onClick={() => navigate("/services/demo")}>Go To Demo</button>
```

The button starts navigation programmatically. The route is still declared in JSX, and `Outlet` is where React Router renders the matched child page. [App.jsx](src/App.jsx) · [Services.jsx](src/pages/Services.jsx)

I styled the button with Tailwind utilities and used `hover:`, `active:`, and `focus-visible:` to give it distinct pointer, press, and keyboard-focus states. [Services.jsx](src/pages/Services.jsx)
