import { useSearchParams } from 'react-router-dom'
import ProductCard from '../../components/ProductCard'
import { products } from '../../data/products'
import { sortProducts } from '../../utils/sortProducts'
import CategoryFilter from './components/CategoryFilter'
import SortSelect from './components/SortSelect'
import { Container, Title, Toolbar, Grid, Empty } from './style'

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams()
  const selected = searchParams.get('categoria')?.split(',').filter(Boolean) ?? []
  const order = searchParams.get('ordem') ?? 'popular'

  const filtered = selected.length
    ? products.filter((product) => selected.includes(product.category))
    : products
  const visibleProducts = sortProducts(filtered, order)

  function updateParam(key, value) {
    setSearchParams((params) => {
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
      return params
    })
  }

  function handleCategoryChange(categories) {
    updateParam('categoria', categories.join(','))
  }

  function handleOrderChange(value) {
    updateParam('ordem', value === 'popular' ? '' : value)
  }

  return (
    <Container>
      <Title>Cardápio</Title>

      <Toolbar>
        <CategoryFilter selected={selected} onChange={handleCategoryChange} />
        <SortSelect value={order} onChange={handleOrderChange} />
      </Toolbar>

      {visibleProducts.length ? (
        <Grid>
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Grid>
      ) : (
        <Empty>Nenhum produto encontrado.</Empty>
      )}
    </Container>
  )
}
