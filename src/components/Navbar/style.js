import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const Wrapper = styled.div`
  position: relative;
  z-index: 20;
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

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 16px 24px;
  }
`

export const Logo = styled.img`
  width: 90px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 64px;
  }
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

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    position: absolute;
    top: 100%;
    left: 0;
    flex-direction: column;
    gap: 0;
    width: 100%;
    background-color: ${({ theme, $variant }) =>
      $variant === 'dark' ? theme.colors.black : theme.colors.white};
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
    font-size: 20px;
    display: ${({ $open }) => ($open ? 'flex' : 'none')};

    a {
      display: block;
      padding: 16px 24px;
    }
  }
`

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`

export const CartButton = styled(Link)`
  position: relative;
  display: flex;
  font-size: 40px;
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 32px;
  }
`

export const MenuButton = styled.button`
  display: none;
  color: inherit;
  font-size: 32px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: flex;
  }
`

export const Badge = styled.span`
  position: absolute;
  top: -6px;
  right: -10px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 11px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  font-family: ${({ theme }) => theme.fonts.text};
  font-size: 12px;
  font-weight: 600;
`
