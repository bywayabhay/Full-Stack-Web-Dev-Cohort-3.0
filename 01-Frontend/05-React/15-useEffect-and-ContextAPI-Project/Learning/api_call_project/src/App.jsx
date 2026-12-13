import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Cart from "./Pages/Cart";
const App = () => {
  const [productsData, setProductsData] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function getProductData() {
      try {
        const { data } = await axios.get("https://fakestoreapi.com/products", {
          signal: controller.signal,
        });
        setProductsData(data);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Could not load products", error);
        }
      }
    }

    getProductData();
    return () => controller.abort();
  }, []);
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      {isCartOpen ? (
        <Cart setIsCartOpen={setIsCartOpen} />
      ) : (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {productsData.map((product) => {
            return (
              <ProductCard key={product.id} product={product} />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default App;
