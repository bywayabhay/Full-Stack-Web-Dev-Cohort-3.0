# Dynamic routing learning notes

This React and Tailwind practice storefront covers declarative routing, dynamic product URLs, and shared cart state. Axios loads the catalog and individual products from Fake Store API.

## Run locally

Use Node.js 22.12 or later and run these commands from this project directory. Open the local URL printed by Vite. Product data and images require internet access.

```bash
npm ci
npm run dev
```

Run `npm run lint` to check the source and `npm run build` to create the production bundle.

## Routes to try

| URL | What to try |
| --- | --- |
| `/` | Open the catalog from Home. |
| `/products` | Click a product image to see its details or add the item to your cart. |
| `/products/7` | Open a product detail page directly to try the single-product request. |
| `/cart` | Change quantities, remove an item, and watch the subtotal update. |
| `/about` | Observe the redirect to Home with the demo guard set to `false`. |

## React Router Declarative Mode

All routes in this exercise use React Router's **Declarative Mode**. `main.jsx` wraps the app in `<BrowserRouter>`, and `PageRoutes.jsx` turns the route array into `<Route>` elements inside `<Routes>`. Each route declares a URL pattern and the component to render. React Router matches the current URL and renders the corresponding component. [main.jsx](src/main.jsx) · [PageRoutes.jsx](src/routes/PageRoutes.jsx) · [React Router mode guide](https://reactrouter.com/start/modes#declarative)

For example, the route for `/products/:id` is equivalent to this JSX:

```jsx
<Route path="/products/:id" element={<ProductDetail />} />
```

When the URL is `/products/7`, React Router matches that route and `ProductDetail` reads `"7"` with `useParams()`. A product image click uses `useNavigate()` to change the URL programmatically. The route declared in JSX still determines which component renders. [ProductCard.jsx](src/components/ProductCard.jsx) · [ProductDetail.jsx](src/pages/ProductDetail.jsx)

## Building the layout and page components

- I created a reusable Neo-Brutalist navbar with Tailwind CSS. Thick borders, hard offset shadows, and bright accents give it its style. On wider screens, a three-column grid balances the logo on the left and keeps Home, About, and Products centered. The labels sit below the logo on narrow screens. [Navbar.jsx](src/components/Navbar.jsx)
- Home, About, and Products started as separate page components with placeholder headings. `App` renders the navbar above the routed page. [App.jsx](src/App.jsx) · [PageRoutes.jsx](src/routes/PageRoutes.jsx)
- `BrowserRouter` wraps the app, and the navbar uses `NavLink` to navigate between `/`, `/about`, and `/products`. [main.jsx](src/main.jsx) · [Navbar.jsx](src/components/Navbar.jsx)

## Fetching the catalog in `App`

- I moved the request from `Home` to `App` so opening `/products` directly also loads the catalog. The effect runs when `App` mounts. Changing pages keeps `App` mounted, and its cleanup aborts a request if the app unmounts. [App.jsx](src/App.jsx)
- The effect uses Axios with `async/await` and `try/catch`. It saves the response array through `setProductsData`. The Products page reads `productsData` with `useContext` and renders a `ProductCard` for each product. [ProductProvider.jsx](src/context/ProductProvider.jsx) · [Products.jsx](src/pages/Products.jsx) · [Fake Store API products endpoint](https://github.com/keikaavousi/fake-store-api#get-all-products)

## Sharing cart state across routes

- `CartProvider` wraps the app so product cards, the navbar, and `/cart` use the same cart while I navigate. The navbar links to `/cart` and shows the total quantity. [main.jsx](src/main.jsx) · [Navbar.jsx](src/components/Navbar.jsx)
- Cart updates use the functional form of `setCartItems` to read the latest state. `some()` checks whether a product already has a cart row, `map()` updates quantities, and `filter()` removes a row. Quantity stays at one until I use **Remove**. [CartProvider.jsx](src/context/CartProvider.jsx)
- `reduce()` calculates the item count and subtotal from `cartItems` during render. The cart formats the subtotal as currency when it displays it. Both the product cards and the cart use the same quantity controls. [Cart.jsx](src/pages/Cart.jsx) · [QuantityControls.jsx](src/components/QuantityControls.jsx)

## Opening a product with a dynamic route

- I added `/products/:id` to the route list. The `:id` segment lets one `ProductDetail` page handle URLs like `/products/1` and `/products/2`. [PageRoutes.jsx](src/routes/PageRoutes.jsx)
- The product image is inside a button. Its click handler calls ``navigate(`/products/${product.id}`)`` using the function returned by `useNavigate()`. [ProductCard.jsx](src/components/ProductCard.jsx)
- `ProductDetail` reads `id` with `useParams()` and uses `await axios.get(...)` to fetch `https://fakestoreapi.com/products/{id}` inside `useEffect`. It saves the response with `setProduct(data)`. The effect runs when the ID changes, and a boolean flag keeps an older response from replacing the current product. [ProductDetail.jsx](src/pages/ProductDetail.jsx) · [Fake Store API single-product endpoint](https://github.com/keikaavousi/fake-store-api#get-a-single-product)

## Trying a protected route

`PageRoutes` wraps the About page with `ProtectedRoute`. The guard reads a hard-coded `isAdmin` flag. When the flag is `true`, it renders its `children`. The current `false` value renders `<Navigate to="/" />`, which sends the browser to Home. This is a client-side routing exercise with a demo flag. [PageRoutes.jsx](src/routes/PageRoutes.jsx) · [ProtectedRoute.jsx](src/routes/ProtectedRoute.jsx)
