import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const QuantityControls = ({ product, quantity }) => {
  const { increaseQuantity, decreaseQuantity } = useContext(CartContext);

  return (
    <div className="inline-flex items-center border-2 border-[#181818] bg-[#fffdf7]">
      <button
        type="button"
        aria-label={`Decrease quantity of ${product.title}`}
        onClick={() => decreaseQuantity(product.id)}
        disabled={quantity === 1}
        className="size-9 cursor-pointer bg-[#a9bdff] font-bold enabled:hover:bg-[#c3d0ff] disabled:cursor-default disabled:opacity-50"
      >
        −
      </button>
      <span aria-live="polite" className="min-w-10 border-x-2 border-[#181818] px-2 py-2 text-center font-mono text-sm font-bold">
        {quantity}
      </span>
      <button
        type="button"
        aria-label={`Increase quantity of ${product.title}`}
        onClick={() => increaseQuantity(product.id)}
        className="size-9 cursor-pointer bg-[#a9bdff] font-bold hover:bg-[#c3d0ff]"
      >
        +
      </button>
    </div>
  );
};

export default QuantityControls;
