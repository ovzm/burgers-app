import { useSearchParams } from 'react-router-dom'
import ProductCard from '../../components/ProductCard'
import { products } from '../../data/products'
import CategoryFilter from './components/CategoryFilter'
import { Container, Title, Toolbar, Grid, Empty } from './style'

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams()
  const selected = searchParams.get('categoria')?.split(',').filter(Boolean) ?? []

  const filtered = selected.length
    ? products.filter((product) => selected.includes(product.category))
    : products

  function handleCategoryChange(categories) {
    if (categories.length) {
      setSearchParams({ categoria: categories.join(',') })
    } else {
      setSearchParams({})
    }
  }

  return (
    <Container>
      <Title>Cardápio</Title>

      <Toolbar>
        <CategoryFilter selected={selected} onChange={handleCategoryChange} />
      </Toolbar>

      {filtered.length ? (
        <Grid>
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Grid>
      ) : (
        <Empty>Nenhum produto encontrado.</Empty>
      )}
    </Container>
  )
}
