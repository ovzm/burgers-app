import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const Wrapper = styled.div`
  background-color: ${({ theme, $variant }) =>
    $variant === 'dark' ? theme.colors.black : theme.colors.white};
`

export const Container = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 24px 48px;
  color: ${({ theme, $variant }) =>
    $variant === 'dark' ? theme.colors.white : theme.colors.black};
`

export const Logo = styled.img`
  width: 90px;
`

export const Menu = styled.ul`
  display: flex;
  gap: 50px;
  font-family: ${({ theme }) => theme.fonts.text};
  font-size: 22px;

  a {
    position: relative;
    padding-bottom: 4px;

    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      width: 0;
      height: 2px;
      background-color: ${({ theme }) => theme.colors.primary};
      transition: width 0.2s;
    }

    &:hover::after {
      width: 100%;
    }
  }
`

export const CartButton = styled(Link)`
  display: flex;
  font-size: 40px;
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`
