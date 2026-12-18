import { useReducer } from 'react'
import { getProductById } from '../data/products'
import { CartContext } from './cartContext'
import { cartReducer, initialCart } from './cartReducer'

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, initialCart)

  const items = cart
    .map((item) => ({ ...item, product: getProductById(item.id) }))
    .filter((item) => item.product)

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  const value = {
    items,
    totalItems,
    totalPrice,
    addItem: (id) => dispatch({ type: 'add', id }),
    increase: (id) => dispatch({ type: 'increase', id }),
    decrease: (id) => dispatch({ type: 'decrease', id }),
    removeItem: (id) => dispatch({ type: 'remove', id }),
    clearCart: () => dispatch({ type: 'clear' }),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
