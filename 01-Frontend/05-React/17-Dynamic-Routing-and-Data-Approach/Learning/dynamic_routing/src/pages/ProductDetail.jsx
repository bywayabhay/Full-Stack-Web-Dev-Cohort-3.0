import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState();

  useEffect(() => {
    let active = true;

    async function fetchProduct() {
      try {
        const { data } = await axios.get(`https://fakestoreapi.com/products/${encodeURIComponent(id)}`);
        if (active) setProduct(data?.id != null ? data : null);
      } catch (error) {
        if (active) {
          console.error("Could not load this product", error);
          setProduct(null);
        }
      }
    }

    fetchProduct();
    return () => {
      active = false;
    };
  }, [id]);

  const hasProduct = product?.id != null && String(product.id) === id;

  return (
    <section>
      <Link to="/products" className="mb-5 inline-block font-bold underline underline-offset-4">
        Back to products
      </Link>

      {!hasProduct && product !== null && <p role="status">Loading product…</p>}
      {product === null && <p role="alert">Could not load this product.</p>}

      {hasProduct && (
        <article className="grid gap-6 border-3 border-[#181818] bg-[#fffdf7] p-4 shadow-[5px_5px_0_#181818] sm:p-6 md:grid-cols-2 md:items-center">
          <div className="grid h-64 place-items-center border-2 border-[#181818] bg-white p-5 sm:h-80">
            <img src={product.image} alt={product.title} className="size-full min-h-0 object-contain" />
          </div>
          <div className="space-y-4">
            <p className="inline-block border-2 border-[#181818] bg-[#a9bdff] px-3 py-1 font-mono text-xs font-bold uppercase">
              {product.category}
            </p>
            <h1 className="text-3xl leading-tight font-black">{product.title}</h1>
            <p className="w-fit border-2 border-[#181818] bg-[#ffdf63] px-3 py-1 font-mono text-xl font-bold shadow-[2px_2px_0_#181818]">
              ${product.price.toFixed(2)}
            </p>
            <p className="leading-relaxed">{product.description}</p>
          </div>
        </article>
      )}
    </section>
  );
};

export default ProductDetail;
