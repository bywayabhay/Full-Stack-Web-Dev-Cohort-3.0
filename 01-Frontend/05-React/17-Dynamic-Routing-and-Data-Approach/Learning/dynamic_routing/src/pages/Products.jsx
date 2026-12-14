import { useContext } from "react";
import ProductCard from "../components/ProductCard";
import { MyProduct } from "../context/ProductContext";

const Products = () => {
  const { productsData } = useContext(MyProduct);

  return (
    <section>
      <h1 className="mb-6 text-3xl font-black">Products</h1>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {productsData.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default Products;
