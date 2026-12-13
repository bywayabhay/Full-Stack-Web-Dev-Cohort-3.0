import { useContext } from "react";
import { CartContext } from "../Context/CartContext";

const Cart = ({ setIsCartOpen }) => {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    subtotal,
    totalItems,
  } = useContext(CartContext);
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
      <div className="mb-8">
        <h1 className="text-4xl font-black text-violet-200">My Cart</h1>
        <p className="mt-2 text-sm text-violet-300">
          {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          {cartItems.map((product) => {
            return (
              <article
                key={product.id}
                className="flex flex-wrap items-center gap-5 rounded-3xl border-[3px] border-violet-950 bg-amber-50 p-5 text-violet-950 shadow-[5px_6px_0_#a78bfa] sm:flex-nowrap"
              >
                <div className="flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-violet-950 bg-violet-100 p-3">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full min-h-0 min-w-0 object-contain mix-blend-multiply"
                  />
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <p className="inline-block rounded-full border-2 border-violet-950 bg-violet-200 px-3 py-1 text-xs font-bold">
                    {product.category}
                  </p>

                  <h2 className="line-clamp-2 text-lg font-black">
                    {product.title}
                  </h2>

                  <p className="text-lg font-black">${product.price}</p>

                  <div className="inline-flex items-center overflow-hidden rounded-xl border-2 border-violet-950 bg-violet-100">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(product.id)}
                      disabled={product.quantity === 1}
                      className="cursor-pointer px-3 py-1.5 text-lg font-black hover:bg-violet-300"
                    >
                      −
                    </button>

                    <span className="border-x-2 border-violet-950 px-4 py-1.5 font-bold">
                      {product.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => increaseQuantity(product.id)}
                      className="cursor-pointer px-3 py-1.5 text-lg font-black hover:bg-violet-300"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeFromCart(product.id)}
                  className="cursor-pointer rounded-xl border-2 border-violet-950 bg-rose-200 px-3 py-2 text-sm font-bold shadow-[2px_2px_0_#2e1065] hover:bg-rose-300 active:translate-y-0.5 active:shadow-none"
                >
                  Remove
                </button>
              </article>
            );
          })}
        </div>
        {cartItems.length > 0 && (
          <aside className="rounded-3xl border-[3px] border-violet-950 bg-amber-50 p-6 text-violet-950 shadow-[5px_6px_0_#a78bfa]">
            <h2 className="mb-6 text-2xl font-black">Order Summary</h2>

            <div className="space-y-4 text-sm font-bold">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-700">Free</span>
              </div>

              <div className="flex justify-between">
                <span>Discount</span>
                <span>$0.00</span>
              </div>
            </div>

            <div className="my-5 border-t-2 border-dashed border-violet-300" />

            <div className="mb-6 flex items-center justify-between">
              <span className="text-lg font-black">Total</span>
              <span className="text-2xl font-black">${subtotal}</span>
            </div>

            <button
              type="button"
              className="w-full cursor-pointer rounded-xl border-2 border-violet-950 bg-amber-300 px-4 py-3 font-black shadow-[3px_3px_0_#2e1065] transition-all hover:bg-amber-400 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={() => setIsCartOpen(false)}
              type="button"
              className="mt-4 w-full cursor-pointer rounded-xl border-2 border-violet-950 bg-violet-200 px-4 py-3 font-bold shadow-[3px_3px_0_#2e1065] transition-all hover:bg-violet-300 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
            >
              Continue Shopping
            </button>
          </aside>
        )}
      </div>
    </main>
  );
};

export default Cart;
