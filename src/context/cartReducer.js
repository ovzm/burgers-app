export const initialCart = []

export function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const item = state.find((cartItem) => cartItem.id === action.id)

      if (item) {
        return state.map((cartItem) =>
          cartItem.id === action.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
        )
      }

      return [...state, { id: action.id, quantity: 1 }]
    }
    case 'increase':
      return state.map((item) =>
        item.id === action.id ? { ...item, quantity: item.quantity + 1 } : item,
      )
    case 'decrease':
      return state
        .map((item) => (item.id === action.id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    case 'remove':
      return state.filter((item) => item.id !== action.id)
    case 'clear':
      return initialCart
    default:
      return state
  }
}
