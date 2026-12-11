import { createRoot } from "react-dom/client";
import "./index.css";
import TestComponent from "./TestComponent.jsx";
import { ContextProvider } from "./context/ContextProvider.jsx";

createRoot(document.getElementById("root")).render(
  <ContextProvider>
    <TestComponent />
  </ContextProvider>,
);
