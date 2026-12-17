export function sortProducts(products, order) {
  const list = [...products]

  switch (order) {
    case 'promotions':
      return list.sort((a, b) => Number(Boolean(b.oldPrice)) - Number(Boolean(a.oldPrice)))
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price)
    default:
      return list.sort((a, b) => b.sales - a.sales)
  }
}
