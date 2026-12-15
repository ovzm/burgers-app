import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 40px;
  width: 100%;
  margin-bottom: 80px;
`

export const Banner = styled(Link)`
  display: flex;
  flex-direction: ${({ $reversed }) => ($reversed ? 'row-reverse' : 'row')};
  align-items: center;
  justify-content: space-between;
  height: 170px;
  padding: 0 64px;
  border-radius: 20px;
  background-color: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.card};
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.01);
  }
`

export const Arrow = styled.span`
  display: flex;
  font-size: 48px;
`

export const Name = styled.h3`
  font-size: 40px;
  font-weight: 400;
`

export const Image = styled.img`
  width: 170px;
  height: 140px;
  object-fit: contain;
`
