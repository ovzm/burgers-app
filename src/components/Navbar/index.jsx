import { Link } from 'react-router-dom'
import { FiShoppingCart } from 'react-icons/fi'
import { useCart } from '../../hooks/useCart'
import logo from '../../assets/logo/logo.png'
import { Wrapper, Container, Logo, Menu, CartButton, Badge } from './style'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/#menu' },
  { label: 'Avaliações', to: '/#avaliacoes' },
  { label: 'Contato', to: '#contato' },
]

export default function Navbar({ variant = 'light' }) {
  const { totalItems } = useCart()

  return (
    <Wrapper $variant={variant}>
      <Container $variant={variant}>
        <Link to="/">
          <Logo src={logo} alt="Burgers" />
        </Link>

        <Menu>
          {links.map((link) => (
            <li key={link.label}>
              <Link to={link.to}>{link.label}</Link>
            </li>
          ))}
        </Menu>

        <CartButton to="/carrinho" aria-label="Carrinho">
          <FiShoppingCart />
          {totalItems > 0 && <Badge>{totalItems}</Badge>}
        </CartButton>
      </Container>
    </Wrapper>
  )
}
