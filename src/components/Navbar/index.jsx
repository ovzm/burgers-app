import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiMenu, FiShoppingCart, FiX } from 'react-icons/fi'
import { useCart } from '../../hooks/useCart'
import logo from '../../assets/logo/logo.png'
import { Wrapper, Container, Logo, Menu, Actions, CartButton, Badge, MenuButton } from './style'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/#menu' },
  { label: 'Avaliações', to: '/#avaliacoes' },
  { label: 'Contato', to: '#contato' },
]

export default function Navbar({ variant = 'light' }) {
  const { totalItems } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <Wrapper $variant={variant}>
      <Container $variant={variant}>
        <Link to="/">
          <Logo src={logo} alt="Burgers" />
        </Link>

        <Menu $open={menuOpen} $variant={variant}>
          {links.map((link) => (
            <li key={link.label}>
              <Link to={link.to} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
        </Menu>

        <Actions>
          <CartButton to="/carrinho" aria-label="Carrinho">
            <FiShoppingCart />
            {totalItems > 0 && <Badge>{totalItems}</Badge>}
          </CartButton>

          <MenuButton
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </MenuButton>
        </Actions>
      </Container>
    </Wrapper>
  )
}
