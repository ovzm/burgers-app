import ProductCard from '../../../../components/ProductCard'
import Categories from '../Categories'
import { products } from '../../../../data/products'
import { Container, Header, Title, Subtitle, Grid, FullMenuLink } from './style'

const featured = products.filter((product) => product.category === 'burgers').slice(0, 6)

export default function Menu() {
  return (
    <Container id="menu">
      <Header>
        <Title>Nosso Cardápio</Title>
        <Subtitle>
          Descubra uma variedade de hambúrgueres artesanais preparados com ingredientes frescos e
          combinações irresistíveis. Cada opção foi cuidadosamente criada para tornar sua refeição
          uma experiência única e memorável.
        </Subtitle>
      </Header>

      <Categories />

      <Grid>
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Grid>

      <FullMenuLink to="/cardapio">Ver cardápio completo</FullMenuLink>
    </Container>
  )
}
