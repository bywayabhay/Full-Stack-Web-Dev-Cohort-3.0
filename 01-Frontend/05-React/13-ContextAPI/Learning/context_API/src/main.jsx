import { createRoot } from "react-dom/client";
import "./index.css";
import TestComponnet from "./TestCompoent.jsx";
import { ContextProvider } from "./context/MyContext.jsx";

createRoot(document.getElementById("root")).render(
  <ContextProvider>
    <TestComponent />
  </ContextProvider>,
);
