import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const Card = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  max-width: 300px;
  padding: 36px 40px 32px;
  border: 1px solid ${({ theme }) => theme.colors.black};
  border-radius: 20px;
  background-color: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.card};
  text-align: center;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-4px);
  }
`

export const Badge = styled.span`
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 4px 10px;
  border-radius: 20px;
  background-color: ${({ theme }) => theme.colors.purple};
  color: ${({ theme }) => theme.colors.white};
  font-size: 12px;
`

export const Image = styled.img`
  width: 150px;
  height: 150px;
  margin-bottom: 8px;
  border-radius: 50%;
  object-fit: cover;
`

export const Name = styled.h3`
  font-size: 22px;
  font-weight: 400;
`

export const Summary = styled.p`
  flex: 1;
  color: ${({ theme }) => theme.colors.gray};
  font-size: 15px;
`

export const DetailsLink = styled(Link)`
  width: 100%;
  margin-top: 8px;
  padding: 10px;
  border-radius: 20px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  font-size: 15px;
  transition: filter 0.2s;

  &:hover {
    filter: brightness(1.1);
  }
`
