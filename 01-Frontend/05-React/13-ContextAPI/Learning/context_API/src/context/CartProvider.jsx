import { useState } from 'react'
import { CartContext } from './CartContext.jsx'

export function CartProvider({ children }) {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])

  return (
    <CartContext.Provider value={{ isCartOpen, setIsCartOpen, cartItems, setCartItems }}>
      {children}
    </CartContext.Provider>
  )
}
