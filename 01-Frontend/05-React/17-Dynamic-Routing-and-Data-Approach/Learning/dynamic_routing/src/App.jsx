import axios from "axios";
import { useContext, useEffect } from "react";
import Navbar from "./components/Navbar";
import { MyProduct } from "./context/ProductContext";
import PageRoutes from "./routes/PageRoutes";

const App = () => {
  const { setProductsData } = useContext(MyProduct);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        const { data } = await axios.get("https://fakestoreapi.com/products", {
          signal: controller.signal,
        });
        if (!Array.isArray(data)) {
          throw new Error("Expected the catalog to be an array");
        }
        setProductsData(data);
      } catch (error) {
        if (!axios.isCancel(error)) {
          console.error("Could not fetch products", error);
        }
      }
    }

    fetchProducts();
    return () => controller.abort();
  }, [setProductsData]);

  return (
    <div className="min-h-screen bg-[#f5f0e4] px-4 pt-6 text-[#181818] sm:px-6 sm:pt-9">
      <Navbar />
      <main className="mx-auto max-w-5xl px-1 py-10">
        <PageRoutes />
      </main>
    </div>
  );
};

export default App;
