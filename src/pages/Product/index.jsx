import { Link, useParams } from 'react-router-dom'
import { getProductById } from '../../data/products'
import { formatPrice } from '../../utils/formatPrice'
import {
  Container,
  Image,
  Info,
  Name,
  Description,
  PriceBox,
  OldPrice,
  Price,
  AddButton,
  NotFound,
} from './style'

export default function Product() {
  const { id } = useParams()
  const product = getProductById(id)

  if (!product) {
    return (
      <NotFound>
        <h1>Produto não encontrado</h1>
        <Link to="/cardapio">Voltar para o cardápio</Link>
      </NotFound>
    )
  }

  return (
    <Container>
      <Image src={product.image} alt={product.name} />

      <Info>
        <div>
          <Name>{product.name}</Name>
          <Description>{product.description}</Description>
        </div>

        <PriceBox>
          {product.oldPrice && <OldPrice>{formatPrice(product.oldPrice)}</OldPrice>}
          <Price>{formatPrice(product.price)}</Price>
          <AddButton type="button">Adicionar no carrinho</AddButton>
        </PriceBox>
      </Info>
    </Container>
  )
}
