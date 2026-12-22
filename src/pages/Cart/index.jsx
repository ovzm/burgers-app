import { useState } from 'react'
import { FiCheckCircle } from 'react-icons/fi'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'
import CartItem from './components/CartItem'
import {
  Container,
  Box,
  Title,
  EmptyMessage,
  List,
  Total,
  Button,
  BackLink,
  Confirmation,
} from './style'

export default function Cart() {
  const { items, totalPrice, clearCart } = useCart()
  const [orderNumber, setOrderNumber] = useState(null)

  function handleSendOrder() {
    setOrderNumber(Math.floor(1000 + Math.random() * 9000))
    clearCart()
  }

  if (orderNumber) {
    return (
      <Container>
        <Confirmation>
          <FiCheckCircle />
          <Title as="h1">Pedido enviado!</Title>
          <p>
            Seu pedido <strong>#{orderNumber}</strong> foi recebido e já está sendo preparado.
          </p>
          <p>Tempo estimado de entrega: 30 a 45 minutos.</p>
        </Confirmation>

        <BackLink to="/">Voltar para a página inicial</BackLink>
      </Container>
    )
  }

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

            <Button type="button" onClick={handleSendOrder}>
              Enviar Pedido
            </Button>
          </>
        ) : (
          <EmptyMessage>O carrinho está vazio.</EmptyMessage>
        )}
      </Box>

      <BackLink to="/">Voltar para a página inicial</BackLink>
    </Container>
  )
}
