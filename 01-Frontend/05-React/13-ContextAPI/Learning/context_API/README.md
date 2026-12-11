# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## What I learned about prop drilling

Only `Component4` needs the `message` prop. The component tree is `TestComponent → Component1 → Component2 → Component3 → Component4`. With props, `Component1`, `Component2`, and `Component3` each have to forward the message so it reaches `Component4`. Passing a prop through components that only forward it is called **prop drilling**.

React Context can let `Component4` read the message directly from a provider higher in the tree.

### Sharing data and managing shared state

- **DSM (Data Sharing Manager) → React Context API.** A provider makes a value available to its descendants. In this example, put a provider in `TestComponent` and have `Component4` read the message with `useContext`. `Component1`, `Component2`, and `Component3` can render their children without accepting or forwarding `message`.
- **GSM (Global State Manager) → Redux or Zustand.** These libraries provide a shared store for state that multiple parts of an app read and update. For example, a navbar can read the cart count, a product card can add an item, and the cart page can read the items. Each component can select the part of the store it needs.

DSM and GSM are learning shorthand here. Context can also share state and updater functions from `useState` or `useReducer`. Redux and Zustand provide store APIs for organizing state, updating it, and subscribing to changes.

### How data moves

#### Prop drilling

Each arrow is a prop passed to a child. The first three components forward `message`, and `Component4` displays it.

```mermaid
flowchart TD
    Test["TestComponent creates message"] -->|message prop| C1["Component1 forwards it"]
    C1 -->|message prop| C2["Component2 forwards it"]
    C2 -->|message prop| C3["Component3 forwards it"]
    C3 -->|message prop| C4["Component4 displays it"]
```

#### DSM · React Context API

Solid arrows show the same component tree. The dotted arrow shows `Component4` reading from Context with `useContext`.

```mermaid
flowchart TD
    Provider["TestComponent provides message"] --> C1["Component1"]
    C1 --> C2["Component2"]
    C2 --> C3["Component3"]
    C3 --> C4["Component4 displays message"]
    Provider -.->|Context value| C4
```

#### GSM · Redux or Zustand

A product card updates the shared cart store. The navbar and cart page subscribe to the part of the store they need.

```mermaid
flowchart TD
    Card["ProductCard"] -->|Add to Cart| Store["Shared cart store"]
    Store -->|Cart count| Navbar["Navbar"]
    Store -->|Cart items| Cart["Cart page"]
```

### Setting up Context

1. **Context object (what I call the store).** Use `createContext()` to create the context. Components use this object to identify which value they want to read. The shared value comes from the provider.
2. **Provider.** Create a provider component that owns or receives the data to share, passes that data as its context `value`, and renders its `children` inside the provider.
3. **Consumer.** A component under the provider calls `useContext(MyContext)` to read the value from the nearest matching provider above it. In this example, `Component4` can read `message` while `Component1`, `Component2`, and `Component3` just render their children.

```mermaid
flowchart LR
    Context["createContext creates MyContext"] --> Provider["Provider supplies the value"]
    Provider --> Tree["Component1 → Component2 → Component3 → Component4"]
    Tree -.-> Reader["Component4 reads it with useContext"]
```

### Passing a component as children

In this checkpoint, `TestComponent` places `<NestedComp />` between the opening and closing `Component1` tags. React makes that JSX available to `Component1` through its `children` prop, and `Component1` decides where to render it.

```jsx
<Component1>
  <NestedComp />
</Component1>
```

### Create and use a Context provider

These steps set up the provider for the existing `TestComponent` example.

1. **Name the files and exports.** Create a `context` folder inside `src`. Name the context file `MyContext.jsx` and its named export `MyStore`. Name the provider file `ContextProvider.jsx` and its named export `ContextProvider`. Match the spelling and capitalization in each import.
2. **Create and export the context.** In `src/context/MyContext.jsx`, import `createContext` from React and call it outside the component. Export the context so consumers can import the same object.
3. **Create and export the provider component.** Accept `children` and define the data you want to share. Use `useState` inside the provider if the data needs to change.
4. **Pass the data as `value` and render `children` inside the provider.** The `value` is what consumers receive. Omitting it causes React's provider warning.

```jsx
// src/context/MyContext.jsx
import { createContext } from 'react'

export const MyStore = createContext(null)
```

```jsx
// src/context/ContextProvider.jsx
import { MyStore } from './MyContext.jsx'

export function ContextProvider({ children }) {
  const message = 'Hello from Context'

  return (
    <MyStore.Provider value={message}>
      {children}
    </MyStore.Provider>
  )
}
```

5. **Wrap the component tree that needs the data.** In `src/main.jsx`, keep the existing `createRoot` and CSS imports, import `ContextProvider`, and wrap `TestComponent` inside it.

```jsx
import { createRoot } from 'react-dom/client'
import './index.css'
import TestComponent from './TestComponent.jsx'
import { ContextProvider } from './context/ContextProvider.jsx'

createRoot(document.getElementById('root')).render(
  <ContextProvider>
    <TestComponent />
  </ContextProvider>
)
```

### Read the shared value

1. **Read the context in the component that needs the data.** Import `useContext` and `MyStore`, then call `useContext(MyStore)` at the top level of `Component4`. React reads the value from the nearest matching provider above it. If there is no matching provider, React returns the default from `createContext` (here, `null`).

```jsx
// src/components/Component4.jsx
import { useContext } from 'react'
import { MyStore } from '../context/MyContext.jsx'

export default function Component4() {
  const message = useContext(MyStore)

  return <p>Component 4 reads: {message}</p>
}
```

2. **Remove the old prop chain.** Have `TestComponent` render `<Component1 />`, then have `Component1`, `Component2`, and `Component3` render `<Component2 />`, `<Component3 />`, and `<Component4 />` respectively. Remove the old `message` parameters and the console logs that used them.
3. **Verify the result.** Run `npm run dev` and confirm the page shows “Component 4 reads: Hello from Context” and the console has no missing-`value` warning.

### Checkpoint · Reading a value in Component4

At this checkpoint, `main.jsx` wrapped `TestComponent` in `ContextProvider`. The provider shares its `centralVal` state through `MyStore`, and `Component4` reads it with `useContext(MyStore)`. The page displays “Hii I'm from Context Provider.” The intermediate components render their children without forwarding the value.

`MyContext.jsx` exports the context object, and `ContextProvider.jsx` exports the provider component. This keeps the provider compatible with Vite's React Fast Refresh lint rule.

### Current checkpoint · Cart state through Context

`main.jsx` renders `App`. In `App.jsx`, `CartProvider` wraps the storefront. The earlier message-sharing demo is in `TestComponent.jsx`.

- `CartContext.jsx` exports the context created with `createContext(null)`.
- `CartProvider.jsx` owns `isCartOpen` and `cartItems` with `useState` and shares them and their setters through the provider's `value`.
- The storefront reads `isCartOpen` to render Home or Cart. `Navbar` changes the selected view, `ProductCard` adds products with `setCartItems`, and `Cart` reads `cartItems` to display the list and total. Product details still use props because they are specific to each card.

```mermaid
flowchart TD
    Main["main.jsx renders App"] --> Provider["CartProvider owns cart state"]
    Provider -->|isCartOpen| View["Storefront chooses Home or Cart"]
    Provider -->|isCartOpen and setIsCartOpen| Nav["Navbar switches views"]
    Provider -->|setCartItems| Card["ProductCard adds an item"]
    Provider -->|cartItems| Cart["Cart renders items and total"]
```

#### Mistakes I fixed

- **Missing provider value.** `<MyStore.Provider>{children}</MyStore.Provider>` caused a warning because the shared data was missing. Pass `value={centralVal}` and keep rendering `children` inside the provider.
- **Misspelled component import.** `TestCompoent.jsx` did not match the actual filename. The file, import path, imported name, and rendered tag now use `TestComponent`.
- **Context and provider exported from the same file.** Vite's React Fast Refresh lint rule flagged the mixed exports. Export the context and provider from their own files.
- **Unused state setter.** The message demo only reads `centralVal`, so it takes just the first value from `useState`. The cart provider uses both setters because components update both pieces of state.
