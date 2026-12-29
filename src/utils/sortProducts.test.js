import { describe, expect, it } from 'vitest'
import { sortProducts } from './sortProducts'

const products = [
  { id: 'a', price: 20, sales: 10 },
  { id: 'b', price: 5, sales: 50, oldPrice: 8 },
  { id: 'c', price: 12, sales: 30 },
]

const ids = (list) => list.map((product) => product.id)

describe('sortProducts', () => {
  it('sorts by sales by default', () => {
    expect(ids(sortProducts(products))).toEqual(['b', 'c', 'a'])
  })

  it('shows promotions first', () => {
    expect(ids(sortProducts(products, 'promotions'))[0]).toBe('b')
  })

  it('sorts by price ascending and descending', () => {
    expect(ids(sortProducts(products, 'price-asc'))).toEqual(['b', 'c', 'a'])
    expect(ids(sortProducts(products, 'price-desc'))).toEqual(['a', 'c', 'b'])
  })

  it('does not mutate the original list', () => {
    sortProducts(products, 'price-asc')

    expect(ids(products)).toEqual(['a', 'b', 'c'])
  })
})
