import { useState } from "react";
import { MyStore } from "./MyContext.jsx";

export function ContextProvider({ children }) {
  const [centralVal] = useState("Hii I'm from Context Provider");

  return <MyStore.Provider value={centralVal}>{children}</MyStore.Provider>;
}
