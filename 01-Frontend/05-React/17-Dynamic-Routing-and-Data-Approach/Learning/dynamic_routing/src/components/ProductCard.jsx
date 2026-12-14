import { useContext } from "react";
import { useNavigate } from "react-router";
import { CartContext } from "../context/CartContext";
import QuantityControls from "./QuantityControls";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart, getQuantity } = useContext(CartContext);
  const quantity = getQuantity(product.id);

  return (
    <article className="flex min-w-0 flex-col border-2 border-[#181818] bg-[#fffdf7] p-4 shadow-[4px_4px_0_#181818]">
      <button
        type="button"
        aria-label={`View details for ${product.title}`}
        onClick={() => navigate(`/products/${product.id}`)}
        className="h-44 w-full cursor-pointer border-b-2 border-[#181818] bg-white p-4 hover:bg-[#f5f0e4] focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <img src={product.image} alt="" loading="lazy" className="size-full object-contain" />
      </button>
      <h2 className="mt-4 grow text-lg leading-tight font-bold">{product.title}</h2>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono font-bold">${product.price.toFixed(2)}</p>
        {quantity > 0 ? (
          <QuantityControls product={product} quantity={quantity} />
        ) : (
          <button
            type="button"
            onClick={() => addToCart(product)}
            aria-label={`Add to cart: ${product.title}`}
            className="cursor-pointer border-2 border-[#181818] bg-[#ffdf63] px-3 py-2 text-sm font-bold shadow-[2px_2px_0_#181818] hover:bg-[#ffe789]"
          >
            Add to cart
          </button>
        )}
      </div>
    </article>
  );
};

export default ProductCard;
