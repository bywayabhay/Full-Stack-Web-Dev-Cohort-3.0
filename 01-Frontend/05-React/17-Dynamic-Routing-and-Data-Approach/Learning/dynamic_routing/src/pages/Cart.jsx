import { useContext } from "react";
import { Link } from "react-router";
import QuantityControls from "../components/QuantityControls";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cartItems, removeFromCart, subtotal } = useContext(CartContext);

  return (
    <section>
      <h1 className="mb-6 text-3xl font-black">Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="grid gap-3">
            {cartItems.map((product) => (
              <li key={product.id} className="flex flex-wrap items-center justify-between gap-4 border-2 border-[#181818] bg-[#fffdf7] p-4 shadow-[3px_3px_0_#181818]">
                <div className="min-w-0 grow basis-48">
                  <h2 className="font-bold">{product.title}</h2>
                  <p className="font-mono text-sm">${(product.price * product.quantity).toFixed(2)}</p>
                </div>
                <QuantityControls product={product} quantity={product.quantity} />
                <button
                  type="button"
                  aria-label={`Remove ${product.title} from cart`}
                  onClick={() => removeFromCart(product.id)}
                  className="cursor-pointer px-2 py-2 text-sm font-bold underline underline-offset-4"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-right font-mono text-lg font-bold">Subtotal ${subtotal.toFixed(2)}</p>
        </>
      )}
      <Link to="/products" className="mt-5 inline-block font-bold underline underline-offset-4">
        Continue shopping
      </Link>
    </section>
  );
};

export default Cart;
