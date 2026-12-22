import { useEffect, useReducer } from 'react'
import { getProductById } from '../data/products'
import { CartContext } from './cartContext'
import { cartReducer, initialCart } from './cartReducer'

const STORAGE_KEY = 'burgers:cart'

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialCart
  } catch {
    return initialCart
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, initialCart, loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch {
      // storage pode estar indisponível (modo privado), o carrinho segue em memória
    }
  }, [cart])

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
