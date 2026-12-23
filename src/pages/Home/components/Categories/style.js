import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 40px;
  width: 100%;
  margin-bottom: 80px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    gap: 24px;
    margin-bottom: 56px;
  }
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

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: 130px;
    padding: 0 32px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    height: 100px;
    padding: 0 16px;
  }
`

export const Arrow = styled.span`
  display: flex;
  font-size: 48px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 28px;
  }
`

export const Name = styled.h3`
  font-size: 40px;
  font-weight: 400;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 30px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 20px;
  }
`

export const Image = styled.img`
  width: 170px;
  height: 140px;
  object-fit: contain;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 120px;
    height: 100px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 80px;
    height: 70px;
  }
`
