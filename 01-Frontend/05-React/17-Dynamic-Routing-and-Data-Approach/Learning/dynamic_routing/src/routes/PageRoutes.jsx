import Home from "../pages/Home";
import About from "../pages/About";
import Products from "../pages/Products";
import ProductDetail from "../pages/ProductDetail";
import Cart from "../pages/Cart";
import { Route, Routes } from "react-router";
import ProtectedRoute from "./ProtectedRoute";
const PageRoutes = () => {
  const routes = [
    { path: "/", element: <Home /> },
    {
      path: "/about",
      element: (
        <ProtectedRoute>
          <About />
        </ProtectedRoute>
      ),
    },
    { path: "/products", element: <Products /> },
    { path: "/products/:id", element: <ProductDetail /> },
    { path: "/cart", element: <Cart /> },
  ];
  return (
    <Routes>
      {routes.map((route) => {
        return (
          <Route key={route.path} path={route.path} element={route.element} />
        );
      })}
    </Routes>
  );
};

export default PageRoutes;
