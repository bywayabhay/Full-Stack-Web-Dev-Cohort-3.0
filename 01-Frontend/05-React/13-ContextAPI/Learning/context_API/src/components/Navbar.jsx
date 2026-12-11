import { useContext } from 'react'
import { CartContext } from '../context/CartContext.jsx'

export default function Navbar() {
  const { isCartOpen, setIsCartOpen } = useContext(CartContext)

  return (
    <nav aria-label="Store navigation">
      <button type="button" aria-pressed={!isCartOpen} onClick={() => setIsCartOpen(false)}>
        Home
      </button>
      <button type="button" aria-pressed={isCartOpen} onClick={() => setIsCartOpen(true)}>
        Cart
      </button>
      <button className="login-button" type="button">Login</button>
    </nav>
  )
}
