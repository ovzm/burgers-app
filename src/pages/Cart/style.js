import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  max-width: 1048px;
  margin: 0 auto;
  padding: 96px 24px 120px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 48px 16px 80px;
  }
`

export const Box = styled.div`
  width: 100%;
  min-height: 350px;
  padding: 26px 20px;
  border-radius: 15px;
  box-shadow: ${({ theme }) => theme.shadows.box};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 20px 12px;
  }
`

export const Title = styled.h1`
  margin: 0 10px 8px;
  font-size: 27px;
  font-weight: 400;
`

export const EmptyMessage = styled.p`
  margin: 0 10px;
  font-family: ${({ theme }) => theme.fonts.text};
  font-size: 20px;
`

export const List = styled.ul`
  margin-bottom: 12px;
`

export const Total = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  padding: 0 10px;
  font-size: 22px;
`

export const Button = styled.button`
  padding: 10px 16px;
  border-radius: 20px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  font-family: ${({ theme }) => theme.fonts.text};
  font-size: 20px;
  transition: filter 0.2s;

  &:hover {
    filter: brightness(1.1);
  }
`

export const BackLink = styled(Button).attrs({ as: Link })``

export const Confirmation = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-family: ${({ theme }) => theme.fonts.text};
  font-size: 18px;
  text-align: center;

  svg {
    color: #3a9d4f;
    font-size: 64px;
  }

  h1 {
    font-family: ${({ theme }) => theme.fonts.title};
  }
`
