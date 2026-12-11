import { useContext } from 'react'
import { CartContext } from '../context/CartContext.jsx'

export default function Cart() {
  const { cartItems } = useContext(CartContext)
  const total = cartItems.reduce((sum, item) => sum + item.price, 0)

  return (
    <section className="cart-view">
      <h1>Your Cart</h1>
      <div className="cart-card">
        {cartItems.length === 0 ? (
          <p className="cart-empty">Your cart is empty.</p>
        ) : (
          <>
            <ul>
              {cartItems.map((item, index) => (
                <li key={index}>
                  <img className="cart-image" src={item.image} alt="" loading="lazy" />
                  <span>{item.title}</span>
                  <strong>
                    {item.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}
                  </strong>
                </li>
              ))}
            </ul>
            <p className="total">
              <span>Total</span>
              <strong>{total.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</strong>
            </p>
          </>
        )}
      </div>
    </section>
  )
}
