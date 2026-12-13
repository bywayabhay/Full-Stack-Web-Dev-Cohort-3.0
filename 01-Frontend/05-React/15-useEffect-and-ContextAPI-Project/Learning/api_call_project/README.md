# Doodle Storefront

Doodle is my React lesson project for combining `useEffect` and Context. I built a catalog from Fake Store API and a shopping cart that keeps quantities in sync between the catalog cards and the cart screen. The app uses Vite, React, Axios, and Tailwind CSS.

## Run locally

With Node.js 22.12+ or a newer LTS release and npm installed, run these commands in this directory and open the URL Vite prints. The catalog and product images need internet access.

```bash
npm ci
npm run dev
```

`npm run lint` checks the code. `npm run build` creates the production bundle.

## How the app works

1. [main.jsx](src/main.jsx) wraps the app in `CartProvider` so the catalog cards and cart view share one cart.
2. [App.jsx](src/App.jsx) owns the product catalog and the Home/Cart view selection. Its effect sends an Axios GET request to `https://fakestoreapi.com/products` when `App` mounts. A successful response replaces the catalog. Cleanup aborts the pending request if the effect is torn down.
3. [ProductCard.jsx](src/components/ProductCard.jsx) receives one product through props. It reads the matching cart quantity from Context and shows **Add to Cart** or quantity controls based on that value.
4. [CartProvider.jsx](src/Context/CartProvider.jsx) stores one row per product ID. Adding an existing product increases its quantity using `map()`. Adding a new product appends a row, and removing one uses `filter()`. Functional state updates use the latest cart state.
5. [Cart.jsx](src/Pages/Cart.jsx) reads the same cart and shows the order summary when it contains products. The item count sums quantities, while the subtotal sums each price times its quantity. Both values come from `cartItems` during render.

## What I learned

| Concept | What I practiced |
| --- | --- |
| Rendering and effects | The catalog request belongs in an effect because it synchronizes with an external API. Starting the request in the component body would repeat it when the response updates state and causes a render. |
| Replacing a fetched collection | The endpoint returns a full catalog. Replacing the array means a repeated request will keep one row per product instead of appending duplicate IDs. Appending makes sense when a response is one page of a larger list. |
| Effect cleanup | Passing an `AbortController` signal to Axios lets cleanup cancel a pending request. Cancellation is expected during teardown, while other failures are logged. |
| Context and props | The provider owns shared cart state. A card still gets its own product via props, and navigation stays local to `App`. Keeping the context object in its own module also satisfies Vite's Fast Refresh lint rule for component exports. |
| Immutable updates and derived values | The cart updates records by stable product ID. Counts and subtotals are calculated from the updated array, so they stay in sync with the quantity controls. |

## Try the flow

1. Open Home and confirm the catalog shows one card per product.
2. Add one product and use **+** to increase it to two. Open Cart and check there is one row, the item count is two, and the subtotal is twice the unit price.
3. Decrease the quantity to one in Cart and check that the decrement control is disabled at one. Return to Home and use the card's **−** control to remove that last unit. Open Cart and check the count is zero and the summary is hidden.
4. Add two different products and remove one in Cart. Check that the remaining product keeps its quantity and the summary reflects only that product. Refresh to confirm the cart starts empty.

## Next practice

The current app logs request failures in the console and leaves the catalog empty. The cart lives in memory. Buy Now, Checkout, Login, and Contact Us are placeholders.

1. Track the catalog request's loading, success, and error states in `App.jsx`. Show a loading message, a separate empty result, and an error with a Retry button. Keep cleanup tied to each request so an older response cannot overwrite a newer attempt.
2. Use browser network throttling to check the loading view. Go offline to check the error, return online to retry, and confirm the catalog contains no repeated products.
3. Use the course's routing lesson to give Home and Cart their own URLs. Keep the cart provider above both routes, then check that switching routes preserves quantities.
