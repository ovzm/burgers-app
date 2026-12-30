import { Link } from 'react-router-dom'
import { Container, Code, Message } from './style'

export default function NotFound() {
  return (
    <Container>
      <Code>404</Code>
      <Message>Ops! Essa página não existe ou foi removida do cardápio.</Message>
      <Link to="/">Voltar para a página inicial</Link>
    </Container>
  )
}
