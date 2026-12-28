import { describe, expect, it } from 'vitest'
import { cartReducer, initialCart } from './cartReducer'

describe('cartReducer', () => {
  it('adds a new product with quantity 1', () => {
    const state = cartReducer(initialCart, { type: 'add', id: 'brasa-prime' })

    expect(state).toEqual([{ id: 'brasa-prime', quantity: 1 }])
  })

  it('increments quantity when adding a product already in the cart', () => {
    const state = cartReducer([{ id: 'brasa-prime', quantity: 1 }], {
      type: 'add',
      id: 'brasa-prime',
    })

    expect(state).toEqual([{ id: 'brasa-prime', quantity: 2 }])
  })

  it('increases and decreases item quantity', () => {
    let state = [{ id: 'cerveja', quantity: 2 }]

    state = cartReducer(state, { type: 'increase', id: 'cerveja' })
    expect(state[0].quantity).toBe(3)

    state = cartReducer(state, { type: 'decrease', id: 'cerveja' })
    expect(state[0].quantity).toBe(2)
  })

  it('removes the item when quantity reaches zero', () => {
    const state = cartReducer([{ id: 'cerveja', quantity: 1 }], { type: 'decrease', id: 'cerveja' })

    expect(state).toEqual([])
  })

  it('removes an item and keeps the others', () => {
    const state = cartReducer(
      [
        { id: 'cerveja', quantity: 1 },
        { id: 'batata-frita', quantity: 2 },
      ],
      { type: 'remove', id: 'cerveja' },
    )

    expect(state).toEqual([{ id: 'batata-frita', quantity: 2 }])
  })

  it('clears the cart', () => {
    const state = cartReducer([{ id: 'cerveja', quantity: 4 }], { type: 'clear' })

    expect(state).toEqual([])
  })
})
