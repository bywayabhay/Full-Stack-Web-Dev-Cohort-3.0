import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import { pageRoutes } from "./routes/pageRoutes";

const App = () => {
  return (
    <div className="flow-root min-h-screen bg-[#1c211e] text-[#dedfd5]">
      <Navbar />
      <main>
        <Routes>
          {pageRoutes.map(({ path, element, children }) => (
            <Route key={path} path={path} element={element}>
              {children?.map((child) => (
                <Route key={child.path} path={child.path} element={child.element} />
              ))}
            </Route>
          ))}
        </Routes>
      </main>
    </div>
  );
};

export default App;
