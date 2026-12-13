import { useContext } from "react";
import { CartContext } from "../Context/CartContext";

const ProductCard = ({ product }) => {
  const {
    addToCart,
    getQuantity,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);
  const quantity = getQuantity(product.id);
  return (
    <article className="flex h-full w-full min-w-0 flex-col rounded-3xl border-[3px] border-violet-950 bg-amber-50 p-4 text-violet-950 shadow-[5px_6px_0_#a78bfa] sm:p-5">
      <div className="grid h-52 shrink-0 place-items-center rounded-2xl border-2 border-violet-950 bg-violet-100 p-5">
        <img
          src={product.image}
          alt={product.title}
          className="h-full min-h-0 w-full object-contain mix-blend-multiply"
        />
      </div>

      <div className="mt-4 flex-1 space-y-2">
        <p className="inline-block -rotate-2 rounded-full border-2 border-violet-950 bg-violet-200 px-3 py-1 text-xs font-bold">
          {product.category}
        </p>

        <h2 className="line-clamp-2 text-lg leading-tight font-black tracking-tight">
          {product.title}
        </h2>

        <p className="line-clamp-3 text-sm leading-relaxed text-violet-950/85">
          {product.description}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-violet-300 pt-4">
        <p className="rounded-xl border-2 border-violet-950 bg-amber-300 px-3 py-1.5 text-lg font-black shadow-[2px_2px_0_#2e1065]">
          ${product.price}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {quantity === 0 ? (
            <button
              onClick={() => addToCart(product)}
              className="rounded-xl border-2 border-violet-950 bg-violet-200 px-3 py-2 text-sm font-bold shadow-[3px_3px_0_#4c1d95] transition-all hover:bg-violet-300 active:translate-y-1 active:shadow-none"
            >
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-violet-950 bg-violet-200 p-1.5 shadow-[3px_3px_0_#4c1d95]">
              <button
                onClick={() =>
                  quantity === 1
                    ? removeFromCart(product.id)
                    : decreaseQuantity(product.id)
                }
                className="flex size-8 items-center justify-center rounded-lg border-2 border-violet-950 bg-amber-50 text-xl font-black transition-all hover:bg-amber-200 active:scale-90"
              >
                −
              </button>

              <span className="text-base font-black">{quantity}</span>

              <button
                onClick={() => increaseQuantity(product.id)}
                className="flex size-8 items-center justify-center rounded-lg border-2 border-violet-950 bg-amber-50 text-xl font-black transition-all hover:bg-amber-200 active:scale-90"
              >
                +
              </button>
            </div>
          )}

          <button
            type="button"
            className="cursor-pointer rounded-xl border-2 border-violet-950 bg-amber-300 px-3 py-2.5 text-sm font-bold shadow-[3px_3px_0_#2e1065] transition-all hover:bg-amber-400 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            Buy Now
          </button>
        </div>

        <p className="text-sm font-bold">
          <span aria-hidden="true" className="mr-1 text-lg text-amber-700">
            ★
          </span>
          {product.rating.rate} / 5{" "}
          <span className="font-medium">({product.rating.count} ratings)</span>
        </p>
      </div>
    </article>
  );
};

export default ProductCard;
