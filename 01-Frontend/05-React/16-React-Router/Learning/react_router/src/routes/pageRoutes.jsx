import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import ServiceDemo from "../pages/ServiceDemo";
import Contact from "../pages/Contact";

export const pageRoutes = [
  { path: "/home", name: "Home", element: <Home /> },
  { path: "/about", name: "About", element: <About /> },
  {
    path: "/services",
    name: "Services",
    element: <Services />,
    children: [{ path: "demo", element: <ServiceDemo /> }],
  },
  { path: "/contact", name: "Contact", element: <Contact /> },
];
