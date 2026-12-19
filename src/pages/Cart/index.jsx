import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'
import CartItem from './components/CartItem'
import { Container, Box, Title, EmptyMessage, List, Total, BackLink } from './style'

export default function Cart() {
  const { items, totalPrice } = useCart()

  return (
    <Container>
      <Box>
        <Title>Meu pedido</Title>

        {items.length ? (
          <>
            <List>
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </List>

            <Total>
              <span>Total:</span>
              <span>{formatPrice(totalPrice)}</span>
            </Total>
          </>
        ) : (
          <EmptyMessage>O carrinho está vazio.</EmptyMessage>
        )}
      </Box>

      <BackLink to="/">Voltar para a página inicial</BackLink>
    </Container>
  )
}
