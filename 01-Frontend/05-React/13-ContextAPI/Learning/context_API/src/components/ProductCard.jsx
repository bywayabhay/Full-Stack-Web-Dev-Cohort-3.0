import { useContext } from 'react'
import { CartContext } from '../context/CartContext.jsx'

export default function ProductCard({
  image,
  name,
  price,
  product,
}) {
  const { setCartItems } = useContext(CartContext)

  return (
    <article className="product-card">
      <img
        className="product-image"
        src={image}
        alt={name}
        loading="lazy"
        decoding="async"
      />
      <h2>{name}</h2>
      <p>
        {price.toLocaleString("en-IN", { style: "currency", currency: "INR" })}
      </p>
      <button
        onClick={() => setCartItems((prev) => [...prev, product])}
        type="button"
      >
        Add to Cart
      </button>
    </article>
  );
}
