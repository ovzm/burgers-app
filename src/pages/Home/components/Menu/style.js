import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 48px 40px;
`

export const Header = styled.header`
  max-width: 900px;
  margin-bottom: 64px;
  text-align: center;
`

export const Title = styled.h2`
  margin-bottom: 20px;
  font-size: 36px;
  font-weight: 400;
`

export const Subtitle = styled.p`
  color: rgba(0, 0, 0, 0.33);
  font-size: 22px;
  line-height: 1.3;
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 56px 48px;
  justify-items: center;
  width: 100%;
`

export const FullMenuLink = styled(Link)`
  margin-top: 56px;
  padding: 12px 32px;
  border: 2px solid ${({ theme }) => theme.colors.primary};
  border-radius: 20px;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 20px;
  transition: background-color 0.2s, color 0.2s;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
  }
`
