import { describe, expect, it } from 'vitest'
import { formatPrice } from './formatPrice'

describe('formatPrice', () => {
  it('formats values as Brazilian currency', () => {
    expect(formatPrice(49)).toBe('R$ 49,00')
    expect(formatPrice(1234.5)).toBe('R$ 1.234,50')
  })
})
